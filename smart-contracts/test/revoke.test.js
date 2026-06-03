const { expect } = require("chai");
const hre = require("hardhat");

describe("CertificateNFT - Thu hồi (Revoke)", function () {
  let certificate, owner, student;

  beforeEach(async function () {
    [owner, student] = await hre.ethers.getSigners();
    const Certificate = await hre.ethers.getContractFactory("CertificateNFT");
    certificate = await Certificate.deploy();
    
    // Cấp sẵn 1 cái bằng (ID = 0) để test thu hồi
    await certificate.mintCertificate(student.address, "ipfs://link-bang-cap");
  });

  it("Admin thu hồi chứng chỉ thành công", async function () {
    // Thu hồi Token ID 0
    await certificate.revokeCertificate(0);
    
    expect(await certificate.balanceOf(student.address)).to.equal(0);
    
    // Token 0 đã bị đốt, gọi ownerOf(0) phải văng lỗi
    await expect(certificate.ownerOf(0))
      .to.be.revertedWithCustomError(certificate, "ERC721NonexistentToken")
      .withArgs(0);
  });

  it("Chặn sinh viên tự ý thu hồi bằng của người khác", async function () {
    const studentContract = certificate.connect(student);
    await expect(
      studentContract.revokeCertificate(0)
    ).to.be.revertedWith("Loi: Chi Admin moi co quyen thuc hien!");
  });
});