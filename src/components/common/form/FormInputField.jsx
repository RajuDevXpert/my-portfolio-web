import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function FormInputField({ 
  control, 
  name, 
  label, 
  placeholder, 
  isTextarea = false,
  type = "text",
  className,
  ...props 
}) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            {isTextarea ? (
              <Textarea 
                placeholder={placeholder} 
                className="min-h-[150px]" 
                {...field} 
                {...props} 
              />
            ) : (
              <Input 
                type={type} 
                placeholder={placeholder} 
                {...field} 
                {...props} 
              />
            )}
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
