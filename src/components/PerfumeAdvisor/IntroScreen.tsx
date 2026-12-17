import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import type { Ref } from "react";

export interface IntroScreenProps {
  questionCount: number;
  onStart: () => void;
  /** Obrázky (cesty) pro dekorativní koláž v úvodu. */
  previewImages?: string[];
  headingRef?: Ref<HTMLHeadingElement>;
}

const pluralizeQuestions = (n: number) =>
  n === 1 ? "otázku" : n >= 2 && n <= 4 ? "otázky" : "otázek";

export function IntroScreen({
  questionCount,
  onStart,
  previewImages = [],
  headingRef,
}: IntroScreenProps) {
  const images = previewImages.slice(0, 3);
  return (
    <Box
      sx={{
        display: "grid",
        gap: { xs: 4, md: 6 },
        alignItems: "center",
        gridTemplateColumns: {
          xs: "1fr",
          md: images.length ? "1.1fr 1fr" : "1fr",
        },
      }}
    >
      <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
        <Typography
          variant="overline"
          component="p"
          sx={{ color: "secondary.dark" }}
        >
          Parfémový poradce
        </Typography>
        <Typography
          variant="h1"
          ref={headingRef}
          tabIndex={-1}
          sx={{ outline: "none", mt: 1, mb: 2 }}
        >
          Najděte vůni, která vás vystihuje
        </Typography>
        <Typography
          sx={{
            color: "text.secondary",
            fontSize: "1.05rem",
            maxWidth: 520,
            mx: { xs: "auto", md: 0 },
            mb: 4,
          }}
        >
          Odpovězte na {questionCount} {pluralizeQuestions(questionCount)} o
          svých preferencích a my vám z naší kolekce vybereme parfémy, které vám
          budou nejlépe sedět.
        </Typography>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            alignItems: "center",
            justifyContent: { xs: "center", md: "flex-start" },
          }}
        >
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            onClick={onStart}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            Začít výběr
          </Button>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Zabere to méně než minutu
          </Typography>
        </Stack>
      </Box>

      {images.length > 0 && (
        <Box
          aria-hidden="true"
          sx={{
            // na mobilu menší koláž nad textem, od desktopu vpravo vedle textu
            order: { xs: -1, md: 0 },
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: { xs: 1.5, sm: 2 },
            alignItems: "end",
            maxWidth: { xs: 300, sm: 420, md: 480 },
            pt: { xs: 2, md: 0 },
            mx: "auto",
            width: "100%",
          }}
        >
          {images.map((src, i) => (
            <Box
              key={src}
              component="img"
              src={src}
              alt=""
              sx={{
                width: "100%",
                aspectRatio: "1 / 1.3",
                objectFit: "cover",
                borderRadius: 1,
                transform:
                  i === 1 ? { xs: "translateY(-12px)", md: "translateY(-24px)" } : "none",
                boxShadow: "0 12px 30px rgba(60, 40, 10, 0.08)",
              }}
            />
          ))}
        </Box>
      )}
    </Box>
  );
}
