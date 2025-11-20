(function() {
    // 获取容器元素
    var container = document.querySelector(".line1 .chart");
    
    // 清空容器内容
    container.innerHTML = '';
    
    // 创建表格容器
    var tableContainer = document.createElement('div');
    tableContainer.className = 'scroll-table-container';
    tableContainer.style.cssText = `
        width: 100%;
        height: 100%;
        overflow: hidden;
        position: relative;
        background: transparent;
    `;
    
    // 创建表格
    var table = document.createElement('table');
    table.style.cssText = `
        width: 100%;
        border-collapse: collapse;
        color: #fff;
        font-size: 12px;
        border: none;
        background: transparent;
    `;
    
    // 创建表头
    var thead = document.createElement('thead');
    thead.innerHTML = `
        <tr style="background: transparent;">
            <th style="padding: 4px 2px; text-align: center; font-weight: bold; border: none;">序号</th>
            <th style="padding: 4px 2px; text-align: center; font-weight: bold; border: none;">姓名</th>
            <th style="padding: 4px 2px; text-align: center; font-weight: bold; border: none;">性别</th>
            <th style="padding: 4px 2px; text-align: center; font-weight: bold; border: none;">籍贯</th>
        </tr>
    `;
    
    // 创建表格主体
    var tbody = document.createElement('tbody');
    tbody.id = 'scrollTableBody';
    tbody.style.cssText = `
        height: 150px;
        overflow: hidden;
        background: transparent;
    `;
    
    // 个人信息数据
    var info = [
        { name: '周永开', gender: '男' },
        { name: '卢永根', gender: '男' },
        { name: '张桂梅', gender: '女' },
        { name: '李夏', gender: '女' },
        { name: '加思来提·麻合苏提', gender: '男' },
        { name: '于海俊', gender: '男' },
        { name: '张小娟', gender: '女' },
        { name: '黄文秀', gender: '女' },
        { name: '刘桂珍', gender: '女' },
        { name: '吴良镛', gender: '男' },
        { name: '王静康', gender: '女' },
        { name: '褚斌', gender: '男' },
        { name: '于桂亭', gender: '男' },
        { name: '魏建军', gender: '男' },
        { name: '原贵生', gender: '男' },
        { name: '毛益民', gender: '男' },
        { name: '汪尔康', gender: '男' },
        { name: '刘永坦', gender: '男' },
        { name: '邹世昌', gender: '男' },
        { name: '陈立群', gender: '男' }
    ];
    
    // 籍贯数据
    var departments = ['四川巴中', '广东广州', '黑龙江牡丹江', '安徽黄山', '新疆乌鲁木齐', 
                       '内蒙古翁牛特旗', '甘肃舟曲', '广西百色', '山西代县', '江苏南京',
                       '河北秦皇岛', '浙江宁波', '河北沧州', '河北保定', '山西河津',
                       '山西襄汾', '江苏镇江', '江苏南京', '上海', '浙江杭州'];
    
    // 合并数据
    var tableData = [];
    for (var i = 0; i < info.length; i++) {
        tableData.push({
            id: i + 1,
            name: info[i].name,
            gender: info[i].gender,
            department: departments[i]
        });
    }
    
    // 初始渲染5条数据
    function renderTableRows(startIndex) {
        var html = '';
        for (var i = 0; i < 5; i++) {
            var dataIndex = (startIndex + i) % tableData.length;
            var item = tableData[dataIndex];
            
            html += `
                <tr style="background: transparent;">
                    <td style="padding: 3px 2px; text-align: center; border: none;">${item.id}</td>
                    <td style="padding: 3px 2px; text-align: center; border: none;">${item.name}</td>
                    <td style="padding: 3px 2px; text-align: center; border: none;">${item.gender}</td>
                    <td style="padding: 3px 2px; text-align: center; border: none;">${item.department}</td>
                </tr>
            `;
        }
        tbody.innerHTML = html;
    }
    
    // 组装表格
    table.appendChild(thead);
    table.appendChild(tbody);
    tableContainer.appendChild(table);
    container.appendChild(tableContainer);
    
    // 实现滚动效果
    var currentStartIndex = 0;
    var scrollInterval = setInterval(function() {
        currentStartIndex = (currentStartIndex + 5) % tableData.length;
        renderTableRows(currentStartIndex);
    }, 2000); // 每2秒滚动一次
    
    // 添加鼠标悬停暂停功能
    tableContainer.addEventListener('mouseenter', function() {
        clearInterval(scrollInterval);
    });
    
    tableContainer.addEventListener('mouseleave', function() {
        scrollInterval = setInterval(function() {
            currentStartIndex = (currentStartIndex + 5) % tableData.length;
            renderTableRows(currentStartIndex);
        }, 2000);
    });
    
    // 初始渲染
    renderTableRows(0);
    
    // 窗口大小调整时重新计算
    window.addEventListener("resize", function() {
        // 表格会自动适应，无需特殊处理
    });
})();