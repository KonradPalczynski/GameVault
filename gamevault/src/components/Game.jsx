import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';

const Game = (props) => {

    return (
        <Grid
            key={props.id}
            size={{ xs: 12, md: 4 }}
        >
            <Card
                sx={{
                    backgroundColor: props.done ? 'lightgrey' : 'lightblue',
                    padding: '20px'
                }}
            >
                <CardHeader
                    title={props.title}
                    sx={{
                        backgroundColor: 'white',
                        borderRadius: '3px',
                        padding: '20px',
                        textAlign: 'center'
                    }}
                />

                <CardContent>
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            padding: '10px'
                        }}
                    >
                        <Typography
                            component="p"
                            variant="subtitle2"
                            color="text.primary"
                        >
                            Platform: {props.platform}
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            padding: '10px',
                            mb: '20px'
                        }}
                    >
                        <Chip
                            label={props.genre}
                            sx={{
                                backgroundColor: "white"
                            }}
                        />
                    </Box>

                    <Typography>
                        Rating: {props.rating}/10
                    </Typography>

                    <Typography
                        component="p"
                        variant="subtitle1"
                        align="center"
                        sx={{ fontStyle: 'italic' }}
                    >
                        {props.description}
                    </Typography>
                </CardContent>

                <CardActions
                    sx={{
                        justifyContent: 'space-between',
                        padding: '20px'
                    }}
                >
                    <Button
                        variant="contained"
                        size="small"
                        color="success"
                        onClick={props.markDone}
                    >
                        {props.done ? "Mark Incomplete" : "Complete"}
                    </Button>

                    <Button
                        variant="contained"
                        size="small"
                        color="error"
                        onClick={props.deleteGame}
                    >
                        Delete
                    </Button>
                </CardActions>
            </Card>
        </Grid>

    )

}

export default Game;