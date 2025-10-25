import {Grid, Card, CardContent, Typography} from "@mui/material";

const DashboardCard = ({title, bgColor, total}) => (
    <Grid size={{ xs: 12, md: 4 }}>
        <Card sx={{ bgcolor: bgColor, color: "#fff" }}>
            <CardContent>
                <Typography variant="h6">{title}</Typography>
                <Typography variant="h4">{total}</Typography>
            </CardContent>
        </Card>
    </Grid>
);

export default DashboardCard;