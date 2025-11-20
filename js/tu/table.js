(function() {
  // 创建样式元素并添加CSS
  const style = document.createElement('style');
  style.textContent = `
    :root {
      --primary-color: #d5b01a;
      --text-color: #fbfbfb;
      --card-bg: #A40000;
      --shadow-color: rgba(0, 0, 0, 0.1);
    }

    .data-container {
      width: 380px;
      position: fixed;
      right: 80px;  
      top: 510px;
      transform: translateY(-50%);
      z-index: 1000;
      font-family: "Microsoft YaHei", sans-serif;
    }

    .table-header {
      background-color: var(--card-bg);
      color: white;
      padding: 6px 10px;
      box-shadow: 0 1px 4px var(--shadow-color);
      border-radius: 4px 4px 0 0;
    }

    .header-grid {
      display: grid;
      grid-template-columns: 40px 70px 40px 1fr;
      gap: 4px;
    }

    .header-item {
      text-align: center;
      font-weight: bold;
      font-size: 12px;
    }

    .scroll-container {
      height: 150px;
      overflow: hidden;
      border: 1px solid #e5e7eb;
      position: relative;
      box-shadow: 0 2px 10px var(--shadow-color);
      border-radius: 0 0 4px 4px;
    }

    .scroll-content {
      transition: transform 0s linear;
    }

    .member-row {
      padding: 6px 10px;
      border-bottom: 1px solid #e5e7eb;
      display: grid;
      grid-template-columns: 40px 70px 40px 1fr;
      gap: 4px;
      align-items: center;
      background-color: var(--card-bg);
      height: 32px;
    }

    .member-row:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }

    .member-row:last-child {
      border-bottom: none;
    }

    .member-item {
      text-align: center;
      font-size: 11px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: var(--text-color);
    }

    .id-number {
      font-weight: bold;
      color: var(--primary-color);
      font-size: 12px;
    }

    .gender-tag {
      display: inline-block;
      padding: 2px 6px;
      border-radius: 999px;
      font-size: 10px;
    }

    .male {
      background-color: rgba(59, 130, 246, 0.2);
      color: #efd90f;
    }

    .female {
      background-color: rgba(236, 72, 153, 0.2);
      color: #efd90f;
    }
  `;
  document.head.appendChild(style);

  // 创建容器元素
  const dataContainer = document.createElement('div');
  dataContainer.className = 'data-container';

  // 创建表头
  const tableHeader = document.createElement('div');
  tableHeader.className = 'table-header';

  const headerGrid = document.createElement('div');
  headerGrid.className = 'header-grid';

  const headerItems = ['序号', '姓名', '性别', '工作单位'];
  headerItems.forEach(text => {
    const headerItem = document.createElement('div');
    headerItem.className = 'header-item';
    headerItem.textContent = text;
    headerGrid.appendChild(headerItem);
  });

  tableHeader.appendChild(headerGrid);
  dataContainer.appendChild(tableHeader);

  // 创建滚动容器
  const scrollContainer = document.createElement('div');
  scrollContainer.className = 'scroll-container';
  scrollContainer.id = 'scroll-container';

  const scrollContent = document.createElement('div');
  scrollContent.className = 'scroll-content';
  scrollContent.id = 'scroll-content';

  scrollContainer.appendChild(scrollContent);
  dataContainer.appendChild(scrollContainer);

  // 添加到页面
  document.body.appendChild(dataContainer);

  // 模拟数据数组
  const membersData = [
    { id: 1, name: '张三', gender: '男', workplace: '县委办' },
    { id: 2, name: '李四', gender: '男', workplace: '县委办' },
    { id: 3, name: '王五', gender: '男', workplace: '组织部' },
    { id: 4, name: '赵六', gender: '男', workplace: '宣传部' },
    { id: 5, name: '刘芳', gender: '女', workplace: '纪委' },
    { id: 6, name: '陈明', gender: '男', workplace: '政法委' },
    { id: 7, name: '杨静', gender: '女', workplace: '统战部' },
    { id: 8, name: '黄伟', gender: '男', workplace: '发改局' },
    { id: 9, name: '周强', gender: '男', workplace: '教育局' },
    { id: 10, name: '吴秀', gender: '女', workplace: '卫健局' },
    { id: 11, name: '郑涛', gender: '男', workplace: '公安局' },
    { id: 12, name: '孙敏', gender: '女', workplace: '民政局' },
    { id: 13, name: '朱勇', gender: '男', workplace: '财政局' },
    { id: 14, name: '马丽', gender: '女', workplace: '人社局' },
    { id: 15, name: '胡军', gender: '男', workplace: '住建局' }
  ];

  // 渲染党员数据
  function renderMembers(members) {
    const container = document.getElementById('scroll-content');
    container.innerHTML = '';
    
    // 复制数据以实现无缝循环
    const displayMembers = [...members, ...members];
    
    // 使用数组遍历方式渲染数据
    displayMembers.forEach((member, index) => {
      const isCloned = index >= members.length;
      const row = document.createElement('div');
      row.className = 'member-row';
      row.setAttribute('data-id', `${member.id}-${isCloned ? 'cloned' : 'original'}`);
      
      // 创建行内容
      const idCell = document.createElement('div');
      idCell.className = 'member-item id-number';
      idCell.textContent = member.id;
      
      const nameCell = document.createElement('div');
      nameCell.className = 'member-item';
      nameCell.textContent = member.name;
      
      const genderCell = document.createElement('div');
      genderCell.className = 'member-item';
      const genderTag = document.createElement('span');
      genderTag.className = `gender-tag ${member.gender === '男' ? 'male' : 'female'}`;
      genderTag.textContent = member.gender;
      genderCell.appendChild(genderTag);
      
      const workplaceCell = document.createElement('div');
      workplaceCell.className = 'member-item';
      workplaceCell.textContent = member.workplace;
      
      // 将单元格添加到行
      row.appendChild(idCell);
      row.appendChild(nameCell);
      row.appendChild(genderCell);
      row.appendChild(workplaceCell);
      
      container.appendChild(row);
    });
  }

  // 实现自动滚动效果
  function startScrollAnimation(members) {
    const container = document.getElementById('scroll-container');
    const content = document.getElementById('scroll-content');
    
    const scrollHeight = 32; // 每行的高度（包括padding和border）
    const duration = 15000; // 总滚动时间（毫秒）
    
    let startTime;
    let scrollPosition = 0;
    
    // 滚动动画函数
    function scrollAnimation(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      
      // 计算当前滚动位置
      scrollPosition = (elapsed / duration) * (scrollHeight * members.length);
      
      // 当滚动到复制的数据部分时，重置位置实现无缝循环
      if (scrollPosition >= scrollHeight * members.length) {
        startTime = timestamp;
        scrollPosition = 0;
      }
      
      // 应用滚动位置
      content.style.transform = `translateY(-${scrollPosition}px)`;
      
      // 继续动画
      requestAnimationFrame(scrollAnimation);
    }
    
    // 开始动画
    requestAnimationFrame(scrollAnimation);
  }

  // 主函数
  function init() {
    // 使用模拟数据
    const members = membersData;
    
    // 渲染数据
    renderMembers(members);
    
    // 开始滚动动画
    startScrollAnimation(members);
  }

  // 页面加载完成后初始化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();