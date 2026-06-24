import { Alert, Box ,Typography, useTheme } from "@mui/material";
import { DataGrid } from '@mui/x-data-grid';
import { tokens } from "../../theme";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import LockOpenOutlinedIcon from "@mui/icons-material/LockOpenOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import Header from "../../Components/header";
import { useState } from "react";
import { useEffect } from "react";
import ProgressCircle from "../../Components/progressCircle";

const Team = () => {
    const theme= useTheme();
    const colors=tokens(theme.palette.mode);

    const [team, setTeam] = useState([]);
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchTeam = async () => {
            try{
                const res = await fetch("http://localhost:5000/api/users")
                if (!res.ok){
                    throw new Error("Failed to fetch team members")
                }
                const data = await res.json();
                setTeam(data);
            }
            catch(error){
                console.error("Error Fetching Team: ", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }
        fetchTeam();
    },[])
    const column=[
        {
            field: "_id",
            headerName: "ID"
        },
        {
            field: "fullName",
            headerName: "Name",
            flex:1,
            cellClassName: 'name-column--cell'
        },
        {
            field: "age",
            headerName: "Age",
            flex: 1
        },
        {
            field: "contact",
            headerName: "Phone Number",
            flex: 1
        },
        {
            field: "email",
            headerName:"Email",
            flex:1
        },
        {
            field: "accessLevel",
            headerName:"Access Level",
            flex:1,
            renderCell:({row: {accessLevel}})=>{
                return(
                    <Box
                        width="60%"
                        m="0 auto"
                        p="5px"
                        display="flex"
                        backgroundColor={
                            accessLevel ==="admin"?
                            colors.greenAccent[600]
                                : accessLevel ==="manager"?
                            colors.greenAccent[500]
                            :colors.greenAccent[500]
                        }
                        borderRadius="4px"
                    >
                        {accessLevel === "admin" && <AdminPanelSettingsOutlinedIcon />}
                        {accessLevel === "manager" && <SecurityOutlinedIcon />}
                        {accessLevel === "user" && <LockOpenOutlinedIcon />}
                        <Typography color={colors.grey[100]} sx={{ ml: "5px" }}>
                            {accessLevel}
                        </Typography>
                    </Box>
                )
            }
        },
    ]


    if (loading) {
        return (
            <Box m="20px">
                <Header title="TEAM" subtitle="Managing the Team Members" />
                <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
                    <ProgressCircle color="secondary" />
                </Box>
            </Box>
        );
    }

    if (error) {
        return (
            <Box m="20px">
                <Header title="TEAM" subtitle="Managing the Team Members" />
                <Alert severity="error" sx={{ mt: 2 }}>
                    Error loading team data: {error}. Make sure the backend is running on port 5000.
                </Alert>
            </Box>
        );
    }

    return(
        <Box m="20px">
            <Header
                title="CONTACTS"
                subtitle="List of Team Contacts for Future Reference"
            />
            <Box
                m="40px 0 0 0"
                height="70vh"
                sx={{
                    "& .MuiDataGrid-footerContainer": {
                    borderTop: "none",
                    backgroundColor: colors.blueAccent[700],
                    },
                    "& .MuiDataGrid-columnHeaders": {
                      backgroundColor: colors.blueAccent[700],
                      borderBottom: "none",
                    },
                }}
            >
                <DataGrid 
                    rows={team}
                    getRowId={(row) => row._id}
                    columns={column} 
                    initialState={{
                        pagination: {
                            paginationModel: {
                            pageSize: 8,
                            },
                        },
                    }}
                />
            </Box>
        </Box>
    )
    
}
export default Team;