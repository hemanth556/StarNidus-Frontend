import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker as MUIDatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

export default function DatePicker({
  label,
  value,
  onChange,
  type = "date",
  disabled = false,
  className = "",
}) {
  const isMonth = type === "month";

  const parsedValue = value
    ? dayjs(value, isMonth ? "YYYY-MM" : "YYYY-MM-DD")
    : null;

  const handleChange = (newValue) => {
    if (!newValue || !newValue.isValid()) {
      onChange?.("");
      return;
    }

    onChange?.(
      isMonth ? newValue.format("YYYY-MM") : newValue.format("YYYY-MM-DD")
    );
  };

  return (
    <div className={className}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <MUIDatePicker
          label={label}
          value={parsedValue}
          onChange={handleChange}
          disabled={disabled}
          views={isMonth ? ["year", "month"] : ["year", "month", "day"]}
          openTo="year"
          format={isMonth ? "MM-YYYY" : "DD-MM-YYYY"}
          slotProps={{
            textField: {
              fullWidth: true,
              variant: "outlined",
              InputLabelProps: { shrink: true },
            },
          }}
          sx={{
            width: "100%",

            "& .MuiOutlinedInput-root": {
              minHeight: "58px",
              borderRadius: "12px",
              backgroundColor: "rgba(255,255,255,0.05)",

              "& fieldset": {
                borderColor: "rgba(255,255,255,0.1)",
              },
              "&:hover fieldset": {
                borderColor: "rgba(255,255,255,0.2)",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#6366f1",
              },
              "&.Mui-disabled fieldset": {
                borderColor: "rgba(255,255,255,0.1)",
              },
            },

            "& .MuiInputLabel-root": {
              color: "#9ca3af",
              fontSize: "0.75rem",
              transform: "translate(16px, 8px) scale(1)",
            },

            "& .MuiInputLabel-root.Mui-focused": {
              color: "#9ca3af",
            },

            "& .MuiInputBase-input": {
              padding: "24px 14px 10px 14px",
              color: "#ffffff !important",
              WebkitTextFillColor: "#ffffff !important",
            },

            "& .MuiSvgIcon-root": {
              color: "#d1d5db",
            },

            "& .MuiIconButton-root": {
              color: "#d1d5db",
            },

            "& .MuiPickersSectionList-root, & .MuiPickersSectionList-root *": {
              color: "#ffffff !important",
            },

            "& .MuiPickersInputBase-root, & .MuiPickersInputBase-root *": {
              color: "#ffffff !important",
            },

            "& .MuiPickersSectionList-section": {
              color: "#ffffff !important",
              WebkitTextFillColor: "#ffffff !important",
            },
          }}
        />
      </LocalizationProvider>
    </div>
  );
}