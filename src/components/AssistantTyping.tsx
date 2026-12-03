import { Box } from "@mui/material";
import { keyframes } from "@mui/system";

const bounce = keyframes`
  0%, 80%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
`;

export function AssistantTyping() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "4px", // Space between the dots
        px: 2,
        py: 1.5,
        backgroundColor: "#f1f1f1", // The gray bubble color from your screenshot
        borderRadius: "12px",
        width: "fit-content",
        ml: 2, // Match the left margin of your assistant messages
        mb: 2,
      }}
    >
      {[0, 1, 2].map((i) => (
        <Box
          key={i}
          sx={{
            width: "6px",
            height: "6px",
            backgroundColor: "#888",
            borderRadius: "50%",
            animation: `${bounce} 1.4s infinite ease-in-out both`,
            // Stagger the animation of each dot so they bounce sequentially
            animationDelay: `-${0.32 - i * 0.16}s`,
          }}
        />
      ))}
    </Box>
  );
}