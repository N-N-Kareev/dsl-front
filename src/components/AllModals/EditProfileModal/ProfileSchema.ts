
import * as yup from "yup";

export const ProfileSchema = yup.object().shape({
  name: yup.string().min(2).max(20).required(),
  lastName: yup.string().min(2).max(20).required(),
  phone: yup.string().matches(/^.{18}$/).required(),
  
});

// +7 (993) 457-35-54