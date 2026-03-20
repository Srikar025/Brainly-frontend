import { ReactElement } from "react";
import { PlusIcon } from "../../icons/Plusicon";
type Varients="primary" | "secondary"
interface ButtonProps{
    variant:Varients;
    size:"sm" | "md" | "lg";
    text:string;
    startIcon?:any;
    endIcon?:any;
    onClick:()=>void;
  }

  const variantStyles={
    "primary":"bg-indigo-100 text-indigo-600",
    "secondary":"bg-indigo-600 text-white"
  }
  const sizeStyles={
    "sm":"px-4 py-1 m-1",
    "md":"p-4 py-1 ",
    "lg":"p-6"
 
  }
  const defaultStyles="rounded-md flex"

  export const Button=(props:ButtonProps)=>{
    return <button className={`${variantStyles[props.variant]} ${defaultStyles} ${sizeStyles[props.size]}`}>
       {props.startIcon ?<div className='pr-2' >{props.startIcon}</div>:null } {props.text} {props.endIcon}</button>
  }
  <Button variant="primary" size="md" onClick={() => {}} text={"hello"} />
