import { Box, Button, TextField ,MenuItem} from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import Header from "../../Components/header";
import { toast } from "react-toastify";


const initialValues={
    fullName:"",
    email:"",
    age:"",
    occupation: "",
    contact:"",
    address:"" ,
    city: "",
    zipCode:"",
    accessLevel:"user"
}
const phoneRegExp =/^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;

const checkoutSchema = yup.object().shape({
    fullName: yup.string().required("Full name is required"),                   
    email: yup.string().email("Invalid email").required("Email is required"),
    age: yup.number()                                                       
        .typeError("Age must be a number")
        .min(18, "Age must be at least 18")
        .max(100, "Age must be less than 100")
        .required("Age is required"),
    contact: yup.string()                                                      
        .matches(phoneRegExp, "Phone number is not valid")
        .required("Phone number is required"),
    address: yup.string().required("Address is required"),
    city: yup.string().required("City is required"), 
    occupation: yup.string().required("Occupation is required"),                         
    zipCode: yup.string().required("Zip code is required"),                  
    accessLevel: yup.string()                                                
        .oneOf(['admin', 'manager', 'user'], "Invalid access level")
        .required("Access level is required"),
});
const Form = () => {

    const isNonMobile= useMediaQuery("(min-width:600px)");
    const handleFormSubmit = async (values, { resetForm, setSubmitting }) => {
        try{
            const response = await fetch('http://localhost:5000/api/users',{   
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(values),
                }
            )
            if(!response.ok){
                const errorData=await response.json();
                throw new Error(errorData.message || 'Failed to create user')
            }
            const newUser = await response.json();
            toast.success("User created successfully!")
            resetForm();

        }catch(error){
            toast.error(`Error: ${error.message}`);
        }finally {
            setSubmitting(false);
        }
    }

    return (
    <Box m="20px">
        <Header title="CREATE USER" subtitle="Create a New User Profile"/>
        <Formik
        onSubmit={handleFormSubmit}
        initialValues={initialValues}
        validationSchema={checkoutSchema} 
        >
            {
                ({
                    values,
                    errors,
                    touched,
                    handleBlur,
                    handleChange,
                    handleSubmit,
                    isSubmitting
                }) => (
                    <form onSubmit={handleSubmit}>
                        <Box
                            display="grid"
                            gap="30px"
                            m="40px 0 0 0"
                            gridTemplateColumns="repeat(4,minmax(0,1fr))"
                            sx={
                                {
                                    "&> div":{gridColumn:isNonMobile ? undefined : "span 4"}
                                }
                            }
                        >
                            <TextField
                                fullWidth
                                variant="filled"
                                type="text"
                                label="Full Name"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.fullName}
                                name="fullName"
                                error={!!touched.fullName && !!errors.fullName}
                                helperText={touched.fullName && errors.fullName}
                                sx={{ gridColumn: "span 4" }}
                            />
                            <TextField
                                fullWidth
                                variant="filled"
                                type="text"
                                label="Email"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.email}
                                name="email"
                                error={!!touched.email && !!errors.email}
                                helperText={touched.email && errors.email}
                                sx={{ gridColumn: "span 2" }}
                            />
                            <TextField
                                fullWidth
                                variant="filled"
                                type="text"
                                label="Contact Number"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.contact}
                                name="contact"
                                error={!!touched.contact && !!errors.contact}
                                helperText={touched.contact && errors.contact}
                                sx={{ gridColumn: "span 2" }}
                            />
                            <TextField
                                fullWidth
                                variant="filled"
                                type="text"
                                label="Occupation"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.occupation}
                                name="occupation"
                                error={!!touched.occupation && !!errors.occupation}
                                helperText={touched.occupation && errors.occupation}
                                sx={{ gridColumn: "span 2" }}
                            />
                            <TextField
                                fullWidth
                                variant="filled"
                                type="text"
                                label="Age"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.age}
                                name="age"
                                error={!!touched.age && !!errors.age}
                                helperText={touched.age && errors.age}
                                sx={{ gridColumn: "span 2" }}
                            />
                            
                            <TextField
                                fullWidth
                                variant="filled"
                                type="text"
                                label="Address"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.address}
                                name="address"
                                error={!!touched.address && !!errors.address}
                                helperText={touched.address && errors.address}
                                sx={{ gridColumn: "span 2" }}
                            />
                            <TextField
                                fullWidth
                                variant="filled"
                                type="text"
                                label="City"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.city}
                                name="city"
                                error={!!touched.city && !!errors.city}
                                helperText={touched.city && errors.city}
                                sx={{ gridColumn: "span 2" }}
                            />
                            <TextField
                                fullWidth
                                variant="filled"
                                type="text"
                                label="Zip Code"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.zipCode}
                                name="zipCode"
                                error={!!touched.zipCode && !!errors.zipCode}
                                helperText={touched.zipCode && errors.zipCode}
                                sx={{ gridColumn: "span 2" }}
                            />
                            <TextField
                                fullWidth
                                variant="filled"
                                select
                                label="Access Level"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.accessLevel}
                                name="accessLevel"
                                error={!!touched.accessLevel && !!errors.accessLevel}
                                helperText={touched.accessLevel && errors.accessLevel}
                                sx={{ gridColumn: "span 2" }}
                            >
                                <MenuItem value="user">User</MenuItem>
                                <MenuItem value="manager">Manager</MenuItem>
                                <MenuItem value="admin">Admin</MenuItem>
                            </TextField>
                        </Box>
                        <Box display="flex" justifyContent="end" mt="20px">
                            <Button type="submit" color="secondary" variant="contained" disabled={isSubmitting}>
                                {isSubmitting ? "Creating..." : "Create New User"}
                            </Button>
                        </Box>
                    </form>
                )
            }
        </Formik>
    </Box>
    );
}

export default Form;