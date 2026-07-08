interface Props {
  imageUrl: string;
  imageName?: string;
}

export default function Profile({ imageUrl, imageName = "some image" }: Props) {
  return <img src={imageUrl} alt={imageName} />;
}
