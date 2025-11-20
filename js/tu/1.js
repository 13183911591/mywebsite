(function() {
    // Initialize ECharts instance
    var myChart = echarts.init(document.querySelector(".bar .chart"));

    // Initial option configuration
    var option = {
        tooltip: {
            show: true,
            formatter: function(params) {
                return params.name + ': ' + params.value + '万名';
            }
        },
        xAxis: {
            type: 'category',
            axisLabel: {
                fontSize: 12,
                color: 'yellow',
            },
            data: ['2019', '2021', '2022', '2023', '2024'],
            splitLine: {  
                show: false  
            },   
        },
        yAxis: {
            type: 'value',
            axisLabel: {
                fontSize: 12,
                color: 'rgba(246, 239, 15, 0.9)',
            },
            min: 6000, // 设置Y轴最小值
            max: 11000  // 设置Y轴最大值
        },
        series: [{
            name: '党员人数',
            data: [
                { value: 9191.4, itemStyle: { color: '#d32f2f' } },
                { value: 9671.2, itemStyle: { color: '#ff6523' } },
                { value: 9804.1, itemStyle: { color: '#ff9825' } },
                { value: 9918.5, itemStyle: { color: '#c5c739' } },
                { value: 10027.1, itemStyle: { color: '#599974' } }
            ], 
            type: 'bar',
            barCategoryGap: '20%', 
            animationDuration: 2000,
            animationEasing: 'elasticOut',
            label: {  
                show: true, // 显示标签  
                position: 'top',
                fontSize: 12,
                color: '#fff',
                formatter: function (params) {
                    return params.value + '万名';
                }
            },
            itemStyle: {
                barBorderRadius: [10, 10, 0, 0] // 垂直柱状图的圆角设置
            }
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

    // 直接设置图表选项
    myChart.setOption(option);

    window.addEventListener("resize", function () {
        myChart.resize();
    });
})();