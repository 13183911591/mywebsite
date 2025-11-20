// 点位分布统计模块
(function() {
    // 1. 实例化对象
    var myChart = echarts.init(document.querySelector(".pie1  .chart"));
    let index = 0;
var colorList = ['#73DDFF', '#73ACFF', '#FDD56A', '#FDB36A', '#FD866A', '#9E87FF', '#58D5FF']
function fun() {
        var timer = setInterval(function() {
         myChart.dispatchAction({
            type: 'hideTip',
            seriesIndex: 0,
            dataIndex: index
        });
        // 显示提示框
        myChart.dispatchAction({
            type: 'showTip',
            seriesIndex: 0,
            dataIndex: index
        });
        // 取消高亮指定的数据图形
        myChart.dispatchAction({
            type: 'downplay',
            seriesIndex: 0,
            dataIndex: index == 0? 5 : index -1
        });
         myChart.dispatchAction({
            type: 'highlight',
            seriesIndex: 0,
            dataIndex: index
        });
        index++;
        if (index > 5) {
            index = 0;
        }
    },3000)
}

    fun()
setTimeout(function() {fun()}, 5000);
option = {
    title: {
        text: '',
        x: 'center',
        y: 'center',
        textStyle: {
            fontSize: 20,
            color: '#fff'
        }
    },
    tooltip: {
        trigger: 'item',
        //设置文字的颜色


    },
    legend: {
        type: 'scroll',
        //让上面的type自动滚动

        orient: 'horizontal',    // 水平放置图例  
        bottom: 'bottom',              // 将图例放置在容器底部  
        //设置图列的文字颜色为白色
        textStyle: {
            color: '#fff'
        },
        //将图例放在底部
    },  
    
    series: [{
        type: 'pie',
        center: ['50%', '55%'],
        radius: ['35%', '65%'],
        clockwise: true,
        avoidLabelOverlap: true,
        hoverOffset: 15,
        itemStyle: {
            normal: {
                color: function(params) {
                    return colorList[params.dataIndex]
                }
            }
        },
        label: {
            show: true,
            position: 'outside',
            color:"#fff",
            
            
            // formatter: '{a|{b}：{d}%}\n{hr|}',
            //修改label线条的长度            
            rich: {
                hr: {
                    backgroundColor: 't',
                    borderRadius: 3,
                    width: 3,
                    height: 3,
                    padding: [3, 3, 0, -12]
                },
                a: {
                    padding: [-30, 15, -20, 15]
                }
            }
        },
        labelLine: {
            normal: {
                length: 20,
                length2: 30,
                lineStyle: {
                    width: 1
                }
            }
        },
        data: [
            // 数据统计截至2024年12月31日
            { value: 904.1, name: '46-50岁'+':904.1万名' },  
            { value: 968.7, name: '41-45岁'+':968.7万名'},  
            { value: 1147.5, name: '36-40岁'+':1147.5万名' },  
            { value: 1076.4, name: '31-35岁'+':1076.4万名' },  
            // { value: 1227.2, name: '30岁及以下'+':1227.2万名'},  
            
            // ... 其他数据项  
        ],
    }],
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
    // 3. 配置项和数据给我们的实例化对象
    myChart.setOption(option);
    window.addEventListener("resize", function () {
        myChart.resize();
    });
  })();