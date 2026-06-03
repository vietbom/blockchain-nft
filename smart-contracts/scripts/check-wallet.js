import { Wallet } from "ethers";
import * as dotenv from "dotenv";

// Nạp các biến cấu hình từ file .env
dotenv.config();

async function main() {
  const privateKey = process.env.PRIVATE_KEY;

  if (!privateKey) {
    console.error("Lỗi: Không tìm thấy PRIVATE_KEY trong file .env!");
    return;
  }

  // Khởi tạo thực thể ví thẳng từ Private Key 
  // Thư viện sẽ tự động tính toán ra địa chỉ ví công khai (Address) ngay lập tức
  const wallet = new Wallet(privateKey);

  console.log("==================================================");
  console.log("Wallet your address:", wallet.address);
  console.log("==================================================");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Có lỗi xảy ra:", error);
    process.exit(1);
  });