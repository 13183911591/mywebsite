// 折线图定制
(function() {
  // 基于准备好的dom，初始化echarts实例
  var myChart = echarts.init(document.querySelector(".line .chart"));
var colorList = ['#73DDFF', '#73ACFF', '#FDD56A', '#FDB36A', '#FD866A', '#9E87FF', '#58D5FF']

option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        label: {
          backgroundColor: '#6a7985'
        }
      }
    },
    legend:{
      show:true,
      top:17,
      textStyle: {  
        color: 'white' // 设置图例字体颜色为蓝色  
    }  
    },
    xAxis: [
      {
        type: 'category',
        boundaryGap: false,
        data: ['2019', '2021', '2022', '2023', '2024'],
        axisLabel: {
          fontSize: 12,
          color: 'white',
          //fontWeight: 'bold'
      },
      }
    ],
    yAxis: [
      {
        type: "value",
        // 修改刻度标签 相关样式
        axisLabel: {
          color: "rgba(255,255,255,.6) ",
          fontSize: 12
        },
        // y轴的线条改为了 2像素
        axisLine: {
          lineStyle: {
            color: "rgba(255,255,255,.1)",
            width: 2
          }
        },
        // y轴分割线的颜色
        splitLine: {
          lineStyle: {
            color: "rgba(255,255,255,.1)"
          }
        }
      }
    ],
    series: [
      {
        name: '党政机关工作人员',
        type: 'line',
        stack: 'Total',
        areaStyle: {},
        emphasis: {
          focus: 'series'
        },
        data: [767.8, 780.5, 778.4, 764.5, 759.2],
        color:'#e83333'
      },
      {
        name: '农牧渔民',
        type: 'line',
        stack: 'Total',
        areaStyle: {},
        emphasis: {
          focus: 'series'
        },
        data: [2556.1, 2592.3, 2603.2,2607.5, 2614.4],
        color:'#ff5722'
      },
      {
        name: '学生',
        type: 'line',
        stack: 'Total',
        areaStyle: {},
        emphasis: {
          focus: 'series'
        },
        data: [196.0, 305.2, 290.1, 277.1, 262.2],
        color:'#ffca28'
      },
      {
        name: '工人',
        type: 'line',
        stack: 'Total',
        areaStyle: {},
        emphasis: {
          focus: 'series'
        },
        data: [644.5, 659.4, 664.9, 664.3, 663.9],
        color:'#65a36a'
      },
      {
        name: '离退休人员',
        type: 'line',
        stack: 'Total',
        label: {
          show: true,
          position: 'top',
          color:'#fff'
        },
        areaStyle: {},
        emphasis: {
          focus: 'series'
        },
        data: [1866.1, 1942.1, 1986.7, 2064.4, 2146.9],
        color:'#1b71bf'
      }
    ],
    grid: {
        top: "20%",
        left: "3%",
        right: "4%",
        bottom: "10%",
        show: true,
        borderColor: "#A80A0A",
        containLabel: true
      },
  };
  myChart.setOption(option);
  window.addEventListener("resize", function () {
    myChart.resize();
});
})();