document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navbar = document.getElementById('navbar');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section[id]');
  const orderButtons = document.querySelectorAll('.order-trigger');
  const productSelect = document.getElementById('productSelect');
  const contactSection = document.getElementById('contact');
  const orderForm = document.getElementById('orderForm');
  const orderResult = document.getElementById('orderResult');

  // 1. เปิด-ปิดเมนูบนหน้าจอมือถือ
  mobileMenuBtn.addEventListener('click', () => {
    navbar.classList.toggle('open');
  });

  // ปิดเมนูมือถืออัตโนมัติเมื่อคลิกลิงก์เมนู
  navItems.forEach((item) => {
    item.addEventListener('click', () => {
      navbar.classList.remove('open');
    });
  });

  // 2. ไฮไลต์เมนูตามตำแหน่ง Section ที่กำลังเลื่อนดู
  window.addEventListener('scroll', () => {
    let currentSection = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navItems.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  // 3. ปุ่ม CTA เลือกสินค้า / โปรโมชั่น แล้วเลื่อนไปยังฟอร์มพร้อมเลือกให้อัตโนมัติ
  orderButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedItem = button.getAttribute('data-product');
      if (selectedItem) {
        productSelect.value = selectedItem;
      }
      contactSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // 4. จัดการส่งฟอร์มสั่งซื้อจำลอง
  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const fullName = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const chosenProduct = productSelect.value;

    orderResult.hidden = false;
    orderResult.innerHTML = `
      <strong>บันทึกคำสั่งซื้อจำลองเรียบร้อยแล้ว!</strong><br>
      ผู้ติดต่อ: ${fullName} (${phone})<br>
      รายการที่เลือก: ${chosenProduct}
    `;
    orderForm.reset();
  });
});