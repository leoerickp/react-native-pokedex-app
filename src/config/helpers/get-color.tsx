import ImageColors from "react-native-image-colors";

export const getColorFromImage = async (image: string) => {
  const fallbackColor = "red";

  if (!ImageColors.getColors) return fallbackColor;

  const colors = await ImageColors.getColors(image, {
    fallback: fallbackColor,
    cache: true,
    key: image,
  });

  switch (colors.platform) {
    case "android":
      return colors.dominant;
    case "ios":
      return colors.background;
    case "web":
      return colors.dominant;
    default:
      return fallbackColor;
  }
};
