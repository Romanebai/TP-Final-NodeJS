const courseService = require("../services/courseService");

const courseController = {
    getAllCourses: async (req, res) => {
        try {
            const courses = await courseService.getAll()
            res.json(courses)
        } catch (error) {
            res.status(500).send(error.message)
        }
    },

    getCourseById: async (req, res) => {
        try {
            const course = await courseService.getById(req.params.id)
            res.json(course)
        } catch (error) {
            res.status(500).send(error.message)
        }
    },

    getCourseByLevel: async (req, res) => {
        try {
            const courses = await courseService.getByLevel(req.params.level);
            if (courses.length === 0) {
                return res.status(404).json({ message: 'No courses found for this level' });
            }
            res.json(courses);
        } catch (error) {
            res.status(500).send(error.message);
        }
    },

    createCourse: async (req, res) => {
        try {
            if (req.user.role !== 'instructor' && req.user.role !== 'admin') {
                return res.status(403).json({ message: 'Access denied. Insufficient role.'})
            }
            const course = await courseService.create(req.body);
            res.status(201).json({ message: 'Course created successfully', course });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    updateCourse: async (req, res) => {
        try {
            if (req.user.role !== 'instructor' && req.user.role !== 'admin') {
                return res.status(403).json({ message: 'Access denied. Insufficient role.' });
            }

            const updated = await courseService.update(req.params.id, req.body);
            res.json({ message: 'Course updated successfully', course: updated });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    deleteCourse: async (req, res) => {
        try {
            if (req.user.role !== 'admin') {
                return res.status(403).json({ message: 'Access denied. Insufficient role.' });
            }
            const course = await courseService.delete(parseInt(req.params.id));
            res.json(course);
        } catch (err) {
            res.status(404).json({ error: err.message });
        }
    },

    searchCourse: async (req, res) => {
    const { keyword } = req.query;

    try {
      const filteredCourses = await courseService.search(keyword);

      res.json({
        count: filteredCourses.length,
        courses: filteredCourses
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  filterByPrice: async(req,res) => {
    
    const { minPrice, maxPrice } = req.query;
    try {
        const courses = await courseService.filter(minPrice, maxPrice);
        res.json({
        count: courses.length,
        courses: courses
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
  },

  statsCourses: async(req,res) => {
    try {
        if (req.user.role !== 'admin') {
                return res.status(403).json({ message: 'Access denied. Insufficient role.' });
            }
        const stats = await courseService.getStats();
        res.json(stats);
        } catch (err) {
        res.status(500).json({ error: err.message });
        }
    }


};

module.exports = courseController;