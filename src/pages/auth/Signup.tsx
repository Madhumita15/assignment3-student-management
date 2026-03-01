import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { registerSchema } from "../../services/validations/auth.validation";
import type { RegisterInterface } from "../../typescript/interface/auth.interface";
import { account, ID, tablesDB } from "../../lib/appwrite.config";
import  {toast}  from "sonner";
import { useNavigate } from "react-router-dom";

const Signup = () => {
    const navigate = useNavigate()
  const {
    handleSubmit,
    reset,
    formState: { errors },
    register,
  } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: RegisterInterface) => {
    try {
      const result = await account.create({
        userId: ID.unique(),
        email: data.email,
        password: data.password,
        name: data.name,
      });

      console.log(result);

       await tablesDB.createRow({
        databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
        tableId: "registration",
        rowId: ID.unique(),
        data: {
          name: data.name,
          email: data.email,
          password: data.password,
        },
      });
      
      toast.success("Register successfully!!")
      navigate("/login")

      
    } catch (error) {
      console.log(error);
      toast.error("User already exist!");
    }
    reset()
  };
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "70px",
        }}
      >
        <Card
          sx={{
            width: "350px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "15px",
            boxShadow: "2px 2px 2px 2px gray",
          }}
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "15px",
                paddingBottom: "20px",
                paddingTop: "15px",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Typography variant="h5">Signup Form</Typography>
              <TextField
                sx={{ width: "300px" }}
                placeholder="Enter name"
                label="Name"
                {...register("name")}
                helperText={errors.name?.message}
                error={!!errors.name}
              />
              <TextField
                sx={{ width: "300px" }}
                placeholder="Enter email"
                label="Email"
                {...register("email")}
                helperText={errors.email?.message}
                error={!!errors.email}
              />
              <TextField
                sx={{ width: "300px" }}
                placeholder="Enter password"
                label="Password"
                {...register("password")}
                helperText={errors.password?.message}
                error={!!errors.password}
              />
              <Button variant="contained" type="submit" sx={{ width: "150px" }}>
                Signup
              </Button>
            </Box>
          </form>
        </Card>
      </Box>
    </>
  );
};

export default Signup;
