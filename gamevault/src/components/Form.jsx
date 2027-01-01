import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';

const AddGameForm = (props) => {

    return (
        <Box
            component="form"
            sx={{
                '& .MuiOutlinedInput-root': { m: 1, width: '30ch' },
            }}
            onSubmit={props.submit}
        >
            <div>
                <TextField
                    required
                    id="outlined-required"
                    name="title"
                    label="Game Title"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    required
                    name="platform"
                    label="Platform"
                    select
                    defaultValue="PC"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                >
                    <MenuItem value="PC">PC</MenuItem>
                    <MenuItem value="PlayStation">PlayStation</MenuItem>
                    <MenuItem value="Xbox">Xbox</MenuItem>
                    <MenuItem value="Nintendo Switch">Nintendo Switch</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                </TextField>
            </div>

            <div>
                <TextField
                    required
                    select
                    name="genre"
                    label="Genre"
                    defaultValue={"Action Adventure"}
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                >
                    <MenuItem value="Action Adventure">Action Adventure</MenuItem>
                    <MenuItem value="RPG">RPG</MenuItem>
                    <MenuItem value="Sports">Sports</MenuItem>
                    <MenuItem value="Shooter">Shooter</MenuItem>
                    <MenuItem value="Strategy">Strategy</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                </TextField>
            </div>

            <div>
                <TextField
                    required
                    name="rating"
                    label="Rating (1-10)"
                    type="number"
                    defaultValue={5}
                    slotProps={{ inputLabel: { shrink: true }, htmlInput: {min: 1, max: 10, step: 1} }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    name="description"
                    id="outlined-multiline-static"
                    label="Game Description"
                    slotProps={{ inputLabel: { shrink: true } }}
                    multiline
                    rows={4}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    sx={{
                        m: 1,
                        p: 1,
                        width: '95%'
                    }}
                >
                    Add Game
                </Button>
            </div>
        </Box>

    )
};

export default AddGameForm;
