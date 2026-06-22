import QRCode from "qrcode";

export async function createQrDataUrl(value: string) {
  return QRCode.toDataURL(value, {
    width: 520,
    margin: 2,
    color: {
      dark: "#111111",
      light: "#FFFFFF"
    }
  });
}
