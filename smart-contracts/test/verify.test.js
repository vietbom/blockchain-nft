const { expect } = require("chai");
const hre = require("hardhat");

describe("CertificateNFT - Xác thực (Verify)", function () {
  let certificate, owner, student;

  beforeEach(async function () {
    [owner, student] = await hre.ethers.getSigners();
    const Certificate = await hre.ethers.getContractFactory("CertificateNFT");
    certificate = await Certificate.deploy();
  });

  it("Xác thực chứng chỉ hợp lệ (Tồn tại & Đúng chủ)", async function () {
    await certificate.mintCertificate(student.address, "ipfs://bang-cap-chuan");
    
    // Check ID 0
    const ownerOfToken = await certificate.ownerOf(0);
    const tokenURI = await certificate.tokenURI(0);

    expect(ownerOfToken).to.equal(student.address);
    expect(tokenURI).to.equal("ipfs://bang-cap-chuan");
  });

  it("Chứng chỉ đã bị thu hồi thì không thể xác thực", async function () {
    await certificate.mintCertificate(student.address, "ipfs://bang-cap-chuan");
    await certificate.revokeCertificate(0); 
    
    // Check ID 0 sẽ báo lỗi không tồn tại
    await expect(certificate.ownerOf(0))
      .to.be.revertedWithCustomError(certificate, "ERC721NonexistentToken")
      .withArgs(0);
  });
});