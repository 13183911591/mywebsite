// 折线图 优秀作品
(function() {
    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.querySelector(".line1 .chart"));
    var option = {
      color: ["#2f89cf"],
      tooltip: {
        trigger: "axis",
        axisPointer: {
          // 坐标轴指示器，坐标轴触发有效
          type: "shadow" // 默认为直线，可选为：'line' | 'shadow'
        }
      },
      // 修改图表的大小
      grid: {
        left: "0%",
        top: "10px",
        right: "0%",
        bottom: "4%",
        containLabel: true
      },
      xAxis: [
        {
          type: "category",
          data: [
            "北京",
            "深圳",
            "杭州",
            "香港",
            "广州",
            "台北",
            "上海",
            "浦东",
            "宁波",
            "苏州",
          ],
          axisTick: {
            alignWithLabel: true
          },
          // 修改刻度标签 相关样式
          axisLabel: {
            color: "white",
            fontSize: "12"
          },
          // 不显示x坐标轴的样式
          axisLine: {
            show: false
          }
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
            name: "直接访问",  
            type: "bar",  
            barWidth: "50%", // 柱图宽度  
            data: [154, 135, 82, 75, 60, 45, 36, 34, 31, 28],  
            // 使用一个函数为每个数据项指定颜色  
            itemStyle: {  
                //柱子上的文字  
                normal: {  
                    color: function (params) {  
                        var colorList = ['#d32f2f','#ff6523','#ff9825','#c5c739','#599974','#1864ab','#1969b2','#1b70bd','#6ea1cf','#0b88f7'];  
                        // 注意：如果数据项的数量超过了颜色数组的长度，需要添加更多的颜色或者使用其他逻辑  
                        return colorList[params.dataIndex % colorList.length]; // 使用模运算来循环颜色数组  
                    },  
                    label: {  
                        // 将柱子的上面变为圆角（注意：这里设置圆角是在 itemStyle 的 barBorderRadius 中）  
                        // 给柱子上的数字加上单位‘位’  
                        formatter: function (params) {  
                            return params.value + '位';  
                        },  
                        show: true, // 显示标签  
                        position: 'top', // 标签位置  
                        textStyle: {  
                            color: '#fff', // 文本颜色  
                            fontSize: 12 // 字体大小  
                        }  
                    },  
                    // 修改柱子圆角  
                    barBorderRadius: [10, 10, 0, 0] // 四个值分别代表左上角、右上角、右下角、左下角，这里设置四个角都是10的圆角  
                }  
            }  
        }  
      ],
      grid: {
        top: "20%",
        left: "3%",
        right: "4%",
        bottom: "10%",
        show: true,
        borderColor: "#012f4a",
        containLabel: true
      },
    };
    // 使用刚指定的配置项和数据显示图表。
    myChart.setOption(option);
    window.addEventListener("resize", function () {
      myChart.resize();
  });
  })();