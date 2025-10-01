import { Box ,useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { tokens } from "../../theme";
import Header from "../../Components/header";
import { mockDataContacts } from '../../Data/mockData';
import { useState } from "react";
import { useEffect } from "react";

const Contacts = () => {
    const theme= useTheme();
    const colors=tokens(theme.palette.mode);

    const [contacts, setContacts ] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const fetchContacts = async() => {
            try{
                console.log("Fetching contacts from backend");
                const res = await fetch('http://localhost:5000/api/contacts');

                if(!res.ok){
                    throw new Error('Failed to fetch contacts');
                }

                const data = await res.json();
                console.log('Contacts Received', data);
                
                setContacts(data);
                setLoading(false);
            }catch(error){
                console.error("Error Fetching Contacts: ", error);
                setLoading(false)
            }
        };
        fetchContacts();
    },[])

    const column=[
        {
            field: "id",
            headerName: "ID",
            flex:0.5,
            valueGetter: (params) => params.row._id
        },
        {
            field: "name",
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
            field: "address",
            headerName:"Address",
            flex:1
        },
        {
            field: "city",
            headerName:"City",
            flex:1
        },
        {
            field: "zipCode",
            headerName:"Zip Code",
            flex:1
        },
    ]

    if(loading){
        return(
            <Box m="20px">
                <Header title="CONTACTS" subtitle="Loading contacts..." />
                <Box display="flex" justifyContent="center" alignItems="center" height="200px">
                    <div>Loading contacts from database...</div>
                </Box>
            </Box> 
        )
    }
    return(
        <Box m="20px">
            <Header
                title="CONTACTS"
                subtitle="List of Contacts for Future Reference"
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
                    "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
                      color: colors.grey[100],
                      borderBottom: "none",
                    },
                }}
            >
                <DataGrid 
                    rows={contacts} 
                    columns={column} 
                    getRowId={(row) => row._id}
                    components={{ Toolbar: GridToolbar }}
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
export default Contacts;