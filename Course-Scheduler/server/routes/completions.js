const router = require('express').Router()
const pool = require('../util/database')
const { getCoursesWithPrereqs, replaceCompletions } = require('../util/courseData')
const authenticateToken = require('../util/authenticateToken')

const isValidCompletionSet = (courses, completed) => {
    return completed.every(id => {
        const course = courses.find(c => c.id === id)
        return course && course.prerequisites.every(p => completed.includes(p))
    })
}

router.get('/completions', authenticateToken, async (req, res) => {
    const userId = req.user.id
    try {
        const [rows] = await pool.query(
            'SELECT course_id FROM completions WHERE user_id = ?', [userId]
        )
        res.json(rows.map(r => r.course_id))
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

router.put('/completions', authenticateToken, async (req, res) => {
    try{
        const userId = req.user.id
        const courseIds = req.body
        const courses = await getCoursesWithPrereqs(pool);
        if (!isValidCompletionSet(courses, courseIds)) {
            return res.status(400).json({
                error: 'Missing course prerequisites'
            });
        }
        await replaceCompletions(pool, userId, courseIds)
        res.status(200).json(courseIds)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})
module.exports = router