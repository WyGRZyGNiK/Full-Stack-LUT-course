import Goal from '../models/goalModel.js';

// @desc Get goals
// @route GET /api/goals
export const getGoals = async (req, res) => {
    const goals = await Goal.find({ user: req.user.id });
    res.status(200).json(goals);
};

// @desc Set goal
// @route POST /api/goals
export const setGoal = async (req, res) => {
    if (!req.body?.text){
        res.status(400);
        throw new Error('Please add a text field');
    }

    const goal = await Goal.create({
        text: req.body.text,
        user: req.user.id,
    });

    res.status(201).json(goal);
};

// @desc Update goal
// @route PUT /api/goals/:id
export const updateGoal = async (req, res) => {
    const goal = await Goal.findById(req.params.id);

    if (!goal){
        res.status(400);
        throw new Error('Goal no found');
    }

    if (!req.user){
        res.status(401);
        throw new Error('User not found');
    }

    if (goal.user.toString() !== req.user.id){
        res.status(401);
        throw new Error('User not authorized');
    }

    const updateGoal = await Goal.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });

    res.status(200).json(updateGoal);
};

// @desc Delete goal
// @route DELETE /api/goals/:id
export const deleteGoal = async (req, res) => {
    const goal = await Goal.findById(req.params.id);

    if (!goal){
        res.status(400);
        throw new Error('Goal no found');
    }

    if (!req.user) {
        res.status(401);
        throw new Error('User not found');
    }

    if (goal.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    await goal.deleteOne();

    res.status(200).json({ id: req.params.id });
};