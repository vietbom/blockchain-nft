const { expect } = require("chai");
const hre = require("hardhat");

describe("CertificateNFT - Tính chất Soulbound (SBT)", function () {
  let certificate, owner, student, otherPerson;

  beforeEach(async function () {
    [owner, student, otherPerson] = await hre.ethers.getSigners();
    const Certificate = await hre.ethers.getContractFactory("CertificateNFT");
    certificate = await Certificate.deploy();
    await certificate.mintCertificate(student.address, "ipfs://link-bang-cap");
  });

  it("Chặn tuyệt đối việc chuyển nhượng, mua bán chứng chỉ", async function () {
    const studentContract = certificate.connect(student);
    
    // Sinh viên gửi Token ID 0 cho người khác
    await expect(
      studentContract.transferFrom(student.address, otherPerson.address, 0)
    ).to.be.revertedWith("Day la SBT (Chung chi so)! Cam mua ban hoac chuyen nhuong!");
  });
});