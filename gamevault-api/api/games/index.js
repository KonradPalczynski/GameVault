import express from 'express';
import Game from './gameModel';
import asyncHandler from 'express-async-handler';

const router = express.Router(); // eslint-disable-line

// Get a user's games
router.get('/', async (req, res) => {
    console.log(req.user);
    const games = await Game.find({ userId: `${req.user._id}`});
    res.status(200).json(games);
});


// Get a user's games
router.get('/user/:uid', async (req, res) => {
    if (req.params.uid !== String(req.user._id)) {
        return res.status(403).json({ msg: "Access denied"});
    }
    const games = await Game.find({ userId: `${req.params.uid}`});
    res.status(200).json(games);
});


// create a game
router.post('/', asyncHandler(async (req, res) => {
    const newGame = req.body;
    newGame.userId = req.user._id;
    const game = await Game(newGame).save();
    res.status(201).json(game);
}));


// Update Game
router.put('/:id', asyncHandler( async (req, res) => {
    const updates = {
        title: req.body.title,
        description: req.body.description,
        platform: req.body.platform,
        genre: req.body.genre,
        rating: req.body.rating,
        done: req.body.done
    };
    
    const result = await Game.updateOne({
        _id: req.params.id,
        userId: req.user._id
    }, updates, { runValidators: true});

    if (result.matchedCount) {
        res.status(200).json({ code:200, msg: 'Game Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Game' });
    }
}));

// delete Game
router.delete('/:id', async (req, res) => {
    const result = await Game.deleteOne({
        _id: req.params.id,
        userId: req.user._id
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Game' });
    }
});

export default router;
