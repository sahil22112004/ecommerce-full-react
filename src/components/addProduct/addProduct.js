import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, TextField, Button, Typography, Paper, MenuItem } from "@mui/material";
import * as z from "zod";
import { useSnackbar } from "notistack";
import { useDispatch, useSelector } from "react-redux";
import { handleAddProduct } from "../../redux/slices/productSlice.js";
import { useNavigate } from "react-router";


function AddProduct() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentUser = useSelector((state)=>state.auth.currentUser)
  const { enqueueSnackbar } = useSnackbar();

  const productSchema = z.object({
    name: z.string().min(1, "Product name is required"),
    description: z.string().min(1, "Description is required"),
    imageUrl: z.string().min(1, "Image is required"),
    stock: z.coerce.number().min(1, "Stock cannot be empty "),
    price: z.coerce.number(),
    category: z.string().min(1, "Category is required"),
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      imageUrl: "",
      stock: "",
      price: "",
      category: "",
    },
  });

  const onSubmit = (product) => {
    const newProduct = {
      id: Date.now(),
      name: product.name,
      userInfo: currentUser,
      discription: product.description,
      img: product.imageUrl,
      category: product.category,
      stock: product.stock,
      price: product.price,
      isOutOfStock: false,
      isBlocked:false
    };

    dispatch(handleAddProduct(newProduct));
    enqueueSnackbar("Product added successfully!", { variant: "success" });
    navigate("/SellerDashBorad")
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
      <Paper elevation={3} sx={{ p: 4, width: "100%", maxWidth: 500 }}>
        <Typography variant="h5" gutterBottom textAlign="center">
          Add Product
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>

          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Product Name"
                variant="filled"
                fullWidth
                error={!!errors.name}
                helperText={errors.name?.message}
                sx={{ mb: 2 }}
              />
            )}
          />

          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Description"
                variant="filled"
                fullWidth
                error={!!errors.description}
                helperText={errors.description?.message}
                sx={{ mb: 2 }}
              />
            )}
          />

          <Controller
            name="imageUrl"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Image URL"
                variant="filled"
                fullWidth
                error={!!errors.imageUrl}
                helperText={errors.imageUrl?.message}
                sx={{ mb: 2 }}
              />
            )}
          />

          {/* Category */}
          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                select
                label="Category"
                variant="filled"
                fullWidth
                error={!!errors.category}
                helperText={errors.category?.message}
                sx={{ mb: 2 }}
              >
                <MenuItem value="electronics">Electronics</MenuItem>
                <MenuItem value="clothing">Clothing</MenuItem>
                <MenuItem value="grocery">Grocery</MenuItem>
                <MenuItem value="automobile">Automobile</MenuItem>
              </TextField>
            )}
          />

          <Controller
            name="stock"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Stock"
                type="number"
                variant="filled"
                fullWidth
                error={!!errors.stock}
                helperText={errors.stock?.message}
                sx={{ mb: 2 }}
              />
            )}
          />

          <Controller
            name="price"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Price"
                type="number"
                variant="filled"
                fullWidth
                error={!!errors.price}
                helperText={errors.price?.message}
                sx={{ mb: 2 }}
              />
            )}
          />

          <Button type="submit" variant="contained" fullWidth size="large" sx={{ mt: 2 }}>
            Add Product
          </Button>
        </form>
      </Paper>
    </Box>
  );
}

export default AddProduct;
