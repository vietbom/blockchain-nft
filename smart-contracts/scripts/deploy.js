import { ethers } from "ethers";
import fs from "fs";
import * as dotenv from "dotenv";

// Nạp các biến cấu hình từ file .env
dotenv.config();

async function main() {
  console.log("🚀 Đang chuẩn bị đẩy CertificateNFT lên mạng Sepolia bằng Ethers nguyên bản...");

  // 1. Khởi tạo đường ống (Provider) và Ví (Wallet) từ file .env
  const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

  // 2. Đọc bản thiết kế (ABI và Bytecode) mà Hardhat vừa biên dịch xong
  const artifactPath = "./artifacts/contracts/CertificateNFT.sol/CertificateNFT.json";
  const artifactJson = fs.readFileSync(artifactPath, "utf8");
  const artifact = JSON.parse(artifactJson);

  // 3. Tạo "Xưởng đúc" Contract chuẩn bị đẩy lên mạng
  const factory = new ethers.ContractFactory(artifact.abi, artifact.bytecode, wallet);

  // 4. Kích nổ lệnh Deploy (gửi giao dịch lên mạng)
  console.log("⏳ Đang gửi giao dịch... Chờ thợ đào Sepolia xác nhận block (khoảng 15-30 giây)...");
  const contract = await factory.deploy();
  
  // Chờ mạng lưới đóng block thành công
  await contract.waitForDeployment();

  console.log("==================================================");
  console.log(" ĐÃ ĐƯA CHỨNG CHỈ SỐ (SBT) LÊN MẠNG SEPOLIA THÀNH CÔNG!");
  console.log(` Địa chỉ Contract là: ${contract.target}`);
  console.log("==================================================");
}

main().catch((error) => {
  console.error("❌ Có lỗi xảy ra:", error);
  process.exitCode = 1;
});