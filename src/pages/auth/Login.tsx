import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import { Box } from "@mui/system";
import Typography from "@mui/material/Typography";
import { loginSchema } from "../../services/validations/auth.validation";
import type { LoginInterface } from "../../typescript/interface/auth.interface";
import { toast } from "sonner";
import { account, tablesDB } from "../../lib/appwrite.config";
import { Query } from "appwrite";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const {
    handleSubmit,
    reset,
    formState: { errors },
    register,
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginInterface) => {
    try {
      const existingUser = await tablesDB.listRows({
        databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
        tableId: "registration",
        queries: [Query.equal("email", [data.email])], // optional
      });
      

      if (existingUser.total > 0) {
        await account.createEmailPasswordSession({
          email: data.email,
          password: data.password,
        });
        toast.success("Login Successfully!!");
        navigate("/admin/dashboard");

        
      }
    } catch (error) {
      console.log(error);
      if(error instanceof Error){
         toast.error(error?.message);
      }
     
    }
    reset();
  };
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "150px",
        }}
      >
        <Card
          sx={{
            width: "350px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "15px",
            boxShadow: "2px 2px 2px  2px gray",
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
              <Typography variant="h5">Login Form</Typography>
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
                Login
              </Button>
            </Box>
          </form>
        </Card>
      </Box>
    </>
  );
};

export default Login;
