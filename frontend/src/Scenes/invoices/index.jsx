import { Alert, Box ,Typography, useTheme } from "@mui/material";
import { DataGrid } from '@mui/x-data-grid';
import { tokens } from "../../theme";
import Header from "../../Components/header";
import { useState } from "react";
import { useEffect } from "react";
import ProgressCircle from "../../Components/progressCircle";

const Invoices = () => {
    const theme= useTheme();
    const colors=tokens(theme.palette.mode);

    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(()=>{
        const fetchInvoices = async () => {
            try{
                const res = await fetch("http://localhost:5000/api/invoices");
                if (!res.ok) throw new Error("Failed to fetch invoices");
                const data = await res.json();
                setInvoices(data);
            }
            catch(error){
                console.error("Error Fetching Invoices", error);
                setError(error.message)
            } finally {
                setLoading(false);
            }
        }
        fetchInvoices();
    },[])

    const column=[
        {
            field: "id",
            headerName: "ID"
        },
        {
            field: "name",
            headerName: "Name",
            flex:1,
            cellClassName: 'name-column--cell'
        },
        {
            field: "phone",
            headerName: "Phone Number",
            flex: 1
        },
        {
            field: "email",
            headerName:"Email",
            flex:1
        },
        {
            field: "cost",
            headerName:"Cost",
            flex:1,
            renderCell: (params) =>(
                <Typography color={colors.greenAccent[500]}>
                    ${params.row.cost}
                </Typography>
            )
        },
        {
            field: "date",
            headerName:"Date",
            flex:1
        }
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
                <Header title="INVOICES" subtitle="List of Invoice Balances" />
                <Alert severity="error" sx={{ mt: 2 }}>
                    Error loading invoices: {error}. Make sure the backend is running on port 5000.
                </Alert>
            </Box>
        );
    }
    return(
        <Box m="20px">
            <Header
                title="INVOICES"
                subtitle="List of Invoice Balances"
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
                    "& .MuiCheckbox-root":{
                        color: `${colors.greenAccent[200]} !important`
                    }
                }}
            >
                <DataGrid 
                    checkboxSelection
                    rows={invoices}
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
export default Invoices;