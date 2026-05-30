# 🗺️ BẢN ĐỒ KIẾN TRÚC HỆ THỐNG - NFT CERTIFICATE SYSTEM

Để hệ thống hoạt động trơn tru và không ai giẫm chân lên code của ai, mọi người vui lòng tuân thủ tuyệt đối cấu trúc thư mục dưới đây. 
**Nếu thay đổi cấu trúc file cần báo để các thành viên biết và nắm bắt được nếu thay đổi đó nghiêm trọng.**

---
blockchain-nft/
│
├── README.md                           ← (File này) Tài liệu hướng dẫn cấu trúc, cách setup và chạy dự án.
├── .gitignore                          ← Chứa danh sách các file/thư mục không đẩy lên Git (node_modules, .env, build).
├── .env.example                        ← File mẫu chứa các key trống để mọi người biết cần xin API key gì (VD: PINATA_KEY=...).
│
│══════════════════════════════════════════════════════════════
│  KHỐI 1 — SMART CONTRACT (DEV 1 PHỤ TRÁCH)
│  Tech stack: Hardhat, Solidity, Ethers.js
│══════════════════════════════════════════════════════════════
├── smart-contracts/
│   │
│   ├── contracts/
│   │   └── CertificateNFT.sol          ← Viết code Solidity lõi. Kế thừa ERC-721. Phải khóa hàm transfer (Soulbound Token - không cho mua bán) và thêm modifier onlyAdmin cho hàm Mint/Revoke.
│   │
│   ├── scripts/
│   │   ├── deploy.js                   ← Viết code dùng ethers.js để biên dịch và đẩy Contract lên mạng Sepolia Testnet. Trả về địa chỉ Contract.
│   │   └── sync-abi.js                 ← Script tự động copy file ABI.json từ thư mục artifacts/ và tự động paste sang thư mục của Backend và Frontend (chạy sau khi deploy xong).
│   │
│   ├── test/                           ← Thư mục chứa các kịch bản test tự động (Mocha/Chai)
│   │   ├── mint.test.js                ← Code test thử hàm đúc chứng chỉ xem có vào đúng ví không.
│   │   ├── revoke.test.js              ← Code test thử tính năng thu hồi (hủy) chứng chỉ.
│   │   ├── verify.test.js              ← Code test thử tính năng tra cứu Token ID.
│   │   └── soulbound.test.js           ← Code test cố tình chuyển nhượng (transfer) NFT sang ví khác xem Contract có chặn lại (revert) đúng hay không.
│   │
│   ├── artifacts/                      ← (Thư mục tự sinh ra khi gõ lệnh compile). Chứa file ABI.json cực kỳ quan trọng.
│   │
│   ├── deployments/
│   │   └── sepolia.json                ← Nơi lưu thủ công hoặc tự động Địa chỉ Contract thật và mã giao dịch (TxHash) sau khi deploy thành công để team FE/BE lấy dùng.
│   │
│   ├── .env                            ← Chứa PRIVATE_KEY của ví Admin, RPC_URL của Alchemy/Infura (KHÔNG PUSH LÊN GIT).
│   ├── .env.example                    ← Mẫu file .env của khối Blockchain.
│   └── hardhat.config.js               ← File cấu hình Hardhat (Khai báo mạng Sepolia, phiên bản Solidity 0.8.x).
│
│══════════════════════════════════════════════════════════════
│  KHỐI 2 — BACKEND (DEV 2 PHỤ TRÁCH)
│  Tech stack: Node.js, Express, PostgreSQL, Pinata SDK
│══════════════════════════════════════════════════════════════
├── backend/
│   │
│   ├── src/
│   │   │
│   │   ├── abi/
│   │   │   └── CertificateNFT.json     ← Chứa file ABI copy từ Blockchain sang (Dùng để BE biết cách gọi Contract).
│   │   │
│   │   ├── config/
│   │   │   ├── database.js             ← Viết code kết nối đến CSDL PostgreSQL (Sử dụng Sequelize).
│   │   │   ├── pinata.js               ← Viết code khởi tạo kết nối với Pinata SDK (truyền API Key vào).
│   │   │   └── blockchain.js           ← Khởi tạo provider (Ethers.js) kết nối với mạng Sepolia và nhúng Private Key của Admin.
│   │   │
│   │   ├── models/
│   │   │   ├── user.model.js           ← Khai báo các cột cho bảng User (id, walletAddress, role, nonce để đăng nhập).
│   │   │   ├── certificate.model.js    ← Khai báo các cột cho bảng Chứng chỉ (id, tokenId, txHash, ipfsHash, status).
│   │   │   └── draft.model.js          ← Khai báo bảng Draft để lưu nháp thông tin sinh viên trước khi bấm Mint thật.
│   │   │
│   │   ├── controllers/
│   │   │   ├── auth.controller.js      ← Nhận request từ FE, giải mã chữ ký ví MetaMask, nếu đúng thì cấp trả Token (JWT).
│   │   │   └── cert.controller.js      ← Nhận file PDF từ FE, gọi ipfs.service, gọi blockchain.service, lưu vào DB và trả kết quả (Thành công/Thất bại) cho FE.
│   │   │
│   │   ├── services/
│   │   │   ├── ipfs.service.js         ← Viết các hàm nghiệp vụ: uploadPdfToIPFS(), uploadMetadataToIPFS(), trả về mã CID.
│   │   │   └── blockchain.service.js   ← Viết các hàm gọi thẳng vào Smart Contract từ phía Server (mint(), revoke()).
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.routes.js          ← Khai báo API: POST /api/v1/auth/login
│   │   │   └── cert.routes.js          ← Khai báo API: POST /api/v1/cert/upload, GET /api/v1/cert/verify/:id
│   │   │
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js      ← Hàm chặn cửa: Phải có JWT hợp lệ và role=Admin mới được đi tiếp.
│   │   │   ├── upload.middleware.js    ← Cấu hình thư viện Multer để nhận file PDF (giới hạn dung lượng max 10MB).
│   │   │   └── error.middleware.js     ← Hàm gom mọi lỗi (try/catch) về một chỗ để trả về thông báo lỗi chuẩn JSON cho FE.
│   │   │
│   │   ├── utils/
│   │   │   ├── format.js               ← Viết các hàm phụ trợ: formatDate(), tạo UUID.
│   │   │   └── response.js             ← Viết hàm chuẩn hóa cấu trúc trả về (Luôn trả về { success: true/false, data: {}, message: "" }).
│   │   │
│   │   └── app.js                      ← File gốc của Backend. Khởi tạo Express app, gộp các routes và middlewares lại, lắng nghe port 3000.
│   │
│   ├── uploads/                        ← Thư mục rỗng (có .gitkeep). Dùng để Multer lưu tạm file PDF tải lên trước khi đẩy đi Pinata.
│   ├── .env                            ← Chứa DB_URL, JWT_SECRET, PINATA_API_KEY (KHÔNG PUSH LÊN GIT).
│   ├── .env.example                    ← Mẫu file .env của Backend.
│   └── package.json                    ← Chứa danh sách các thư viện (express, ethers, multer, jsonwebtoken, pg).
│
│══════════════════════════════════════════════════════════════
│  KHỐI 3 — FRONTEND (DEV 3 PHỤ TRÁCH)
│  Tech stack: ReactJS, Vite, Ethers.js, TailwindCSS (hoặc tương đương)
│══════════════════════════════════════════════════════════════
└── frontend/
    │
    ├── public/
    │   └── favicon.ico                 ← Icon trang web
    │
    ├── src/
    │   │
    │   ├── abi/
    │   │   └── CertificateNFT.json     ← Copy file ABI từ smart-contracts/artifacts/ (hoặc dùng script sync-abi.js)
    │   │
    │   ├── config/
    │   │   └── index.js                ← Chứa cấu hình (CONTRACT_ADDRESS, CHAIN_ID, IPFS_GATEWAY, API_BASE_URL) đọc từ file .env qua import.meta.env
    │   │
    │   ├── services/
    │   │   ├── api.js                  ← Dùng axios/fetch gọi backend (cấu hình sẵn baseURL, tự động gắn JWT vào header)
    │   │   └── web3.js                 ← Dùng ethers.js tương tác ví: connectWallet(), getContract(), mint(), revoke(), verify()
    │   │
    │   ├── hooks/                      ← Custom Hooks tái sử dụng logic
    │   │   ├── useWallet.js            ← Logic kết nối/ngắt kết nối MetaMask, lắng nghe sự kiện đổi ví (accountsChanged)
    │   │   ├── useAuth.js              ← Logic gọi API login bằng chữ ký, lưu thẻ JWT vào localStorage
    │   │   └── useCerts.js             ← Logic fetch danh sách chứng chỉ, cấp phát, thu hồi
    │   │
    │   ├── context/
    │   │   └── AuthContext.jsx         ← AuthProvider quản lý state toàn cục: { user, token, login, logout }, bọc ngoài main.jsx
    │   │
    │   ├── pages/                      ← Các trang giao diện chính
    │   │   ├── LoginPage.jsx           ← Trang đăng nhập (Chỉ có 1 nút: Kết nối MetaMask -> Ký xác nhận -> Nhận JWT)
    │   │   ├── MintPage.jsx            ← Trang cấp phát bằng (Admin): Form upload PDF + nhập địa chỉ ví nhận -> Mint
    │   │   ├── MyCertsPage.jsx         ← Trang danh sách bằng: Hiển thị các chứng chỉ thuộc về ví đang kết nối
    │   │   ├── CertDetailPage.jsx      ← Trang xem chi tiết chứng chỉ, xem file PDF, có nút Thu hồi (nếu là Admin)
    │   │   └── VerifyPage.jsx          ← Trang tra cứu công khai (Public): Nhập Token ID để kiểm tra bằng thật/giả
    │   │
    │   ├── components/                 ← Các UI component dùng chung
    │   │   ├── layout/
    │   │   │   ├── Navbar.jsx          ← Thanh menu trên cùng: Chứa Logo, hiển thị địa chỉ ví (rút gọn), nút Đăng xuất
    │   │   │   └── ProtectedRoute.jsx  ← Component bọc các Route cần bảo mật. Nếu chưa có JWT thì tự đá về /login
    │   │   │
    │   │   ├── ui/
    │   │   │   ├── Button.jsx          ← Nút bấm dùng chung (có các màu primary, danger, outline)
    │   │   │   ├── LoadingSpinner.jsx  ← Vòng xoay chờ kết quả (Mờ phông nền phía sau khi giao dịch pending)
    │   │   │   ├── ErrorMessage.jsx    ← Thông báo lỗi màu đỏ, có nút Thử lại
    │   │   │   └── WalletBadge.jsx     ← Cục hiển thị địa chỉ ví rút gọn (VD: 0x123...abcd)
    │   │   │
    │   │   └── cert/
    │   │       ├── CertCard.jsx        ← Thẻ UI hiển thị tóm tắt 1 chứng chỉ trong trang MyCertsPage
    │   │       ├── CertForm.jsx        ← Form nhập thông tin cấp phát chứng chỉ
    │   │       └── StatusBadge.jsx     ← Nút hiển thị trạng thái: Hợp lệ (Xanh) / Đã bị hủy (Đỏ)
    │   │
    │   ├── utils/
    │   │   ├── format.js               ← Các hàm tiện ích: shortenAddress(), formatDate(), formatTxHash()
    │   │   └── storage.js              ← Các hàm bọc localStorage: getToken(), setToken(), removeToken()
    │   │
    │   ├── App.jsx                     ← File chứa React Router để định tuyến toàn bộ các trang web
    │   └── main.jsx                    ← File gốc của React, bọc AuthContext và Router, chèn vào root HTML
    │
    ├── .env                            ← Chứa VITE_API_BASE_URL, VITE_CONTRACT_ADDRESS, VITE_CHAIN_ID, VITE_IPFS_GATEWAY (Không đẩy lên Git)
    ├── .env.example                    ← File mẫu .env của khối Frontend
    ├── index.html                      ← File HTML khởi chạy của Vite
    ├── vite.config.js                  ← File cấu hình Vite (Có thể set proxy /api trỏ về localhost:3000 để tránh lỗi CORS)
    └── package.json                    ← Chứa danh sách các thư viện: react, react-dom, ethers, axios, react-router-dom...