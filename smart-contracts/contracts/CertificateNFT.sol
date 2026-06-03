// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";

contract CertificateNFT is ERC721URIStorage {
    address public admin;
    uint256 private _nextTokenId;

    // Modifier: Chỉ cho phép tài khoản Admin (người deploy contract) chạy lệnh
    modifier onlyAdmin() {
        require(msg.sender == admin, "Loi: Chi Admin moi co quyen thuc hien!");
        _;
    }

    // Khởi tạo tên chứng chỉ là CertificateNFT và ký hiệu là CERT
    constructor() ERC721("CertificateNFT", "CERT") {
        admin = msg.sender;
    }

    // Hàm đúc chứng chỉ (Mint) - Chỉ Admin được gọi
    function mintCertificate(address recipient, string memory tokenURI)
        public
        onlyAdmin
        returns (uint256)
    {
        uint256 tokenId = _nextTokenId;
        _nextTokenId++;

        _mint(recipient, tokenId);
        _setTokenURI(tokenId, tokenURI);

        return tokenId;
    }

    // Hàm thu hồi chứng chỉ (Revoke) - Chỉ Admin được gọi
    function revokeCertificate(uint256 tokenId) public onlyAdmin {
        _burn(tokenId);
    }

    // KHÓA HÀM TRANSFER: Biến NFT thành Soulbound Token (SBT)
    function _update(address to, uint256 tokenId, address auth)
        internal
        override
        returns (address)
    {
        address from = _ownerOf(tokenId);
        
        // Nếu không phải quá trình Mint (from == 0) và không phải Burn (to == 0)
        // Thì chặn đứng mọi hành vi chuyển nhượng
        if (from != address(0) && to != address(0)) {
            revert("Day la SBT (Chung chi so)! Cam mua ban hoac chuyen nhuong!");
        }
        
        return super._update(to, tokenId, auth);
    }
}