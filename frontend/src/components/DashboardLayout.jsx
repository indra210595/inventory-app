import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import {Box} from "@mui/material";

const DashboardLayout = ({children}) => {
    return (
        <Box sx={{display : "flex"}}>
            <Sidebar />
            <Box sx={{flex : 1, bgcolor: "#f5f5f5", minHeight: "100vh"}}>
                <Navbar />
                <Box sx={{p: 3}}>
                    {children}
                </Box>
            </Box>
        </Box>
    );
};

export default DashboardLayout;