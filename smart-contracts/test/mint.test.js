const { expect } = require("chai");
const hre = require("hardhat");

describe("CertificateNFT - Cấp phát (Mint)", function () {
  let certificate, owner, student;

  beforeEach(async function () {
    [owner, student] = await hre.ethers.getSigners();
    const Certificate = await hre.ethers.getContractFactory("CertificateNFT");
    certificate = await Certificate.deploy();
  });

  it("Admin cấp chứng chỉ thành công cho sinh viên", async function () {
    await certificate.mintCertificate(student.address, "ipfs://link-bang-cap-cua-sinh-vien");
    
    // Token đầu tiên được cấp sẽ có ID là 0
    expect(await certificate.balanceOf(student.address)).to.equal(1);
    expect(await certificate.ownerOf(0)).to.equal(student.address);
    expect(await certificate.tokenURI(0)).to.equal("ipfs://link-bang-cap-cua-sinh-vien");
  });

  it("Chặn người lạ (không phải Admin) tự ý cấp chứng chỉ", async function () {
    const studentContract = certificate.connect(student);
    
    await expect(
      studentContract.mintCertificate(student.address, "ipfs://fake-link")
    ).to.be.revertedWith("Loi: Chi Admin moi co quyen thuc hien!");
  });
});