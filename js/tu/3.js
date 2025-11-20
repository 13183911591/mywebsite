// 点位分布统计模块
(function () {
  // 1. 实例化对象
  var myChart = echarts.init(document.querySelector(".pie .chart"));
  var maskImage = new Image();
  var colors = ['#d32f2f', '#ff6523', '#ff9825', '#c5c739', '#599974', '#1864ab', '#1969b2', '#1b70bd', '#6ea1cf', '#0b88f7'];
  
  // 定义具体的数据值（单位：人）
  var detailedData = [
    { value: 40, name: '其他职业', count: 20.3+'万' },
    { value: 38, name: '党政机关', count: 10.1+'万'},
    { value: 32, name: '企事业单位', count: 29.9+'万' },
    { value: 30, name: '工人', count: 14.9 +'万'},
    { value: 28, name: '学生', count: 81.2 +'万'},
    { value: 26, name: '农牧渔民', count: 34.6 +'万'}
  ];
  
  var option = {
     legend: {
      top: 'top',
      textStyle: {  
        color: 'white'
      }
    },
    toolbox: {
      show: true,
      right: '3%',
      bottom: '5%',
      orient: 'vertical',
      feature: {
        mark: { show: true },
        dataView: { 
          show: true, 
          readOnly: false,
          title: '数据视图',
          iconStyle: {
            borderColor: '#fff',
            color: '#fff'
          }
        },
        restore: { 
          show: true,
          title: '刷新',
          iconStyle: {
            borderColor: '#fff',
            color: '#fff'
          }
        },
        saveAsImage: { 
          show: true,
          title: '保存为图片',
          iconStyle: {
            borderColor: '#fff',
            color: '#fff'
          }
        }
      },
      iconStyle: {
        borderColor: '#fff',
        color: '#fff'
      },
      textStyle: {
        color: '#fff'
      }
    },
    series: [
      {
        name: '发展党员职业分布',
        type: 'pie',
        radius: [10, 85],
        center: ['50%', '60%'],
        roseType: 'area',
        itemStyle: {
          borderRadius: 8
        },
        // 添加标签配置
        label: {
          show: true,
          formatter: function(params) {
            // 显示名称和具体人数
            return `${params.name}\n${params.data.count}人`;
          },
          color: '#fff',
          fontSize: 12,
          fontWeight: 'bold'
        },
        // 添加引导线配置
        labelLine: {
          show: true,
          length: 10,
          length2: 15,
          smooth: true
        },
        // 使用详细数据
        data: detailedData
      }
    ]
  };
  
  myChart.setOption(option);
  
  // 响应式调整
  let resizeTimeout;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function () {
      myChart.resize();
    }, 100);
  });
})();