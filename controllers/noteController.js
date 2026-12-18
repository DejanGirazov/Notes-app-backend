import Note from "../MongoDB/models/noteModel.js";
import List from "../MongoDB/models/listModel.js";

export const createNote = async (req, res) => {
  try {
    const { title, content, expirationDate } = req.body;
    const trimmedTitle = title?.trim();
    if (!trimmedTitle) {
      return res.status(400).json({ error: "Title is required" });
    }
    if (trimmedTitle.length > 250) {
      return res
        .status(400)
        .json({ error: "Title cannot exceed 250 characters" });
    }
    const userId = req.user._id;
    const newNote = new Note({
      user: userId,
      title: trimmedTitle,
      content: content || "",
      expirationDate: expirationDate || null,
    });
    await newNote.save();
    return res.status(201).json(newNote);
  } catch (err) {
    console.error("Error creating note:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const getNotes = async (req, res) => {
  try {
    const userId = req.user._id;

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));

    const skip = (page - 1) * limit;

    const notes = await Note.find({ user: userId })
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit);

    const totalNotes = await Note.countDocuments({ user: userId });

    return res.status(200).json({
      notes,
      currentPage: page,
      totalPages: Math.ceil(totalNotes / limit),
      totalNotes,
    });
  } catch (err) {
    console.error("Error fetching notes:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const getNote = async (req, res) => {
  try {
    const userId = req.user._id;
    const note = await Note.findOne({ user: userId, _id: req.params.id });
    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }
    return res.status(200).json(note);
  } catch (err) {
    console.error("Error getting note:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const updateNote = async (req, res) => {
  try {
    const { title, content, expirationDate, pinned } = req.body;
    const userId = req.user._id;
    const note = await Note.findOne({ user: userId, _id: req.params.id });
    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }
    if (title !== undefined) {
      const trimmedTitle = title?.trim();

      if (!trimmedTitle) {
        return res.status(400).json({ error: "Title cannot be empty" });
      }

      if (trimmedTitle.length > 250) {
        return res.status(400).json({
          error: "Title cannot exceed 250 characters",
        });
      }

      note.title = trimmedTitle;
    }

    if (content !== undefined) {
      note.content = content;
    }

    if (expirationDate !== undefined) {
      note.expirationDate = expirationDate;
    }

    if (pinned !== undefined) {
      note.pinned = pinned;
    }
    await note.save();
    return res.status(200).json(note);
  } catch (err) {
    console.error("Error updating note:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const deleteNote = async (req, res) => {
  try {
    const userId = req.user._id;
    const note = await Note.findOne({ user: userId, _id: req.params.id });
    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }
    await Note.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "Note deleted successfully" });
  } catch (err) {
    console.error("Error deleting note:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const searchNotes = async (req, res) => {
  try {
    const userId = req.user._id;
    const { query } = req.query;

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = 20;
    const skip = (page - 1) * limit;

    if (!query || query.trim() === "") {
      return res.status(400).json({ error: "Search query is required" });
    }

    const filter = {
      user: userId,
      $or: [
        { title: { $regex: query.trim(), $options: "i" } },
        { content: { $regex: query.trim(), $options: "i" } },
      ],
    };

    const notes = await Note.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit);

    const totalNotes = await Note.countDocuments(filter);

    return res.status(200).json({
      notes,
      currentPage: page,
      totalPages: Math.ceil(totalNotes / limit),
      totalNotes,
    });
  } catch (err) {
    console.error("Error searching notes:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const getFeed = async (req, res) => {
  try {
    const userId = req.user._id;

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));

    const skip = (page - 1) * limit;

    const feed = await Note.aggregate([
      {
        $match: { user: userId },
      },
      {
        $addFields: { type: "note" },
      },
      {
        $unionWith: {
          coll: "lists",
          pipeline: [
            { $match: { user: userId } },
            { $addFields: { type: "list" } },
            {
              $lookup: {
                from: "listentries",
                localField: "_id",
                foreignField: "list",
                as: "entries",
              },
            },
          ],
        },
      },
      {
        $sort: { pinned: -1, createdAt: -1, _id: -1 },
      },
      {
        $sort: { createdAt: -1, _id: -1 },
      },
      {
        $skip: skip,
      },
      {
        $limit: limit,
      },
    ]);

    const totalItems =
      (await Note.countDocuments({ user: userId })) +
      (await List.countDocuments({ user: userId }));

    return res.status(200).json({
      feed,
      currentPage: page,
      totalPages: Math.ceil(totalItems / limit),
      totalItems,
    });
  } catch (err) {
    console.error("Error getting the feed:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
