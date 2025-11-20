(function () {
    var myChart = echarts.init(document.querySelector(".map .chart"));

    const airDate = [
        { name: '河北', value: 0 },
        { name: '山西', value: 0 },
        { name: '辽宁', value: 0 },
        { name: '吉林', value: 0 },
        { name: '黑龙江', value: 0 },
        { name: '江苏', value: 0 },
        { name: '浙江', value: 0 },
        { name: '安徽', value: 0 },
        { name: '福建', value: 0 },
        { name: '江西', value:0 },
        { name: '山东', value: 0 },
        { name: '河南', value: 0 },
        { name: '湖北', value: 0 },
        { name: '湖南', value: 0 },
        { name: '广东', value: 0 },
        { name: '海南', value: 0 },
        { name: '四川', value: 0 },
        { name: '贵州', value: 0 },
        { name: '云南', value: 0 },
        { name: '陕西', value: 0 },
        { name: '甘肃', value: 0 },
        { name: '青海', value: 0 },
        { name: '台湾', value: 0 },
        { name: '上海', value: 0 },
        { name: '北京', value: 0 },
        { name: '宁夏', value: 0 },
        { name: '内蒙古', value: 0 },
        { name: '西藏', value: 0 },
        { name: '新疆', value: 0 },
        { name: '广西', value: 0 },
        { name: '重庆', value: 0 },
        { name: '天津', value: 0 },
        { name: '南海诸岛', value: '-' }, // Adjusted this value to a string to avoid potential issues
        { name: '香港', value: 0 },
        { name: '澳门', value: '-' }, // Adjusted this value to a string to avoid potential issues
    ];

    var option = {
        title: {
            text: "各省份党建数据地图分布",
            left: 'center',
            top: '5%',
            textStyle: {
                color: 'yellow'
            }
        },
        tooltip: {
            trigger: 'item',
            position:'top'
        },
        geo: {
            map: 'china',
            roam: false,
            label: {
                emphasis: {
                    show: false
                }
            },
            itemStyle: {
                normal: {
                    areaColor: '#323c48',
                    borderColor: '#111'
                },
                emphasis: {
                    areaColor: '#2a333d'
                }
            }
        },
        visualMap: {
            show: true,
            calculable: false,
            min: 0,
            max: 50,
            // inRange: {
            //     color: ['#2e6ded', '#2c9d81', '#ffca28', '#e83333']
            // },
            textStyle: {
                color: 'white',
                fontWeight: 800,
                fontSize: 15
            }
        },
        series: [
            {
                data: airDate,
                name: '党员数量',
                type: 'map',
                mapType: 'china',
                roam: false,
                label: {
                    show: false,
                    color: 'white'
                },
                itemStyle: {
                    normal: {
                        borderColor: 'rgba(0, 0, 0, 0.2)'
                    },
                    emphasis: {
                        areaColor: '#ef3a3aff',
                        shadowOffsetX: 0,
                        shadowOffsetY: 0,
                        shadowBlur: 20,
                        borderWidth: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                }
            },
            {
                name: '党员数量',
                type: 'scatter',
                coordinateSystem: 'geo',
                
                // data: [
                //     { name: '上海', value: [121.4737, 31.2304, 120], itemStyle: { color: 'white' } }, 
                //     { name: '广东', value: [113.2667, 23.132, 90], itemStyle: { color: 'white' } },
                //     { name: '浙江', value: [120.1536, 30.2875, 80], itemStyle: { color: 'white' } },
                //     { name: '四川', value: [104.0657, , 70], itemStyle: { color: 'white' } },
                //     { name: '河南', value: [113.6500, 34.7667, 60], itemStyle: { color: 'white' } },
                //     { name: '湖北', value: [114.2986, 30.5844, 50], itemStyle: { color: 'white' } },
                //     { name: '陕西', value: [108.9480, 34.2632, 40], itemStyle: { color: 'white' } },
                //     { name: '湖南', value: [112.9823, 28.1944, 30], itemStyle: { color: 'white' } },
                //     { name: '福建', value: [119.2965, 26.0745, 20], itemStyle: { color: 'white' } },
                //     { name: '辽宁', value: [123.4294, 41.8357, 10], itemStyle: { color: 'white' } },
                //     { name: '天津', value: [117.2000, 39.1333, 120], itemStyle: { color: 'white' } },
                //     { name: '重庆', value: [106.4500, 29.5667, 90], itemStyle: { color: 'white' } },
                //     { name: '吉林', value: [125.3500, 43.8833, 80], itemStyle: { color: 'white' } },
                //     { name: '云南', value: [102.7000, 25.0500, 70], itemStyle: { color: 'white' } },
                //     { name: '新疆', value: [87.6833, 43.7667, 60], itemStyle: { color: 'white' } },
                //     { name: '甘肃', value: [103.7333, 36.0333, 50], itemStyle: { color: 'white' } },
                //     { name: '青海', value: [101.7500, 36.5667, 40], itemStyle: { color: 'white' } },
                //     { name: '内蒙古', value: [111.6708, 40.8183, 30], itemStyle: { color: 'white' } },
                //     { name: '黑龙江', value: [126.6333, 45.7500, 20], itemStyle: { color: 'white' } },
                //     { name: '贵州', value: [106.7000, 26.5667, 10], itemStyle: { color: 'white' } },
                //     { name: '西藏', value: [91.1333, 29.6500, 10], itemStyle: { color: 'white' } },
                //     { name: '广西', value: [108.3500, 22.8167, 10], itemStyle: { color: 'white' } },
                //     { name: '宁夏', value: [106.2000, 38.4667, 10], itemStyle: { color: 'white' } },
                //     { name: '海南', value: [110.3000, 20.0000, 10], itemStyle: { color: 'white' } },
                //     { name: '香港', value: [114.1667, 22.3333, 10], itemStyle: { color: 'white' } },
                //     { name: '澳门', value: [113.5500, 22.1667, 10], itemStyle: { color: 'white' } },
                //     { name: '台湾', value: [121.5500, 25.0333, 10], itemStyle: { color: 'white' } },
                //     { name: '北京', value: [116.4000, 39.9000, 10], itemStyle: { color: 'white' } },
                //     { name: '上海', value: [121.4737, 31.2304, 10], itemStyle: { color: 'white' } },
                //     { name: '天津', value: [117.2000, 39.1333, 10], itemStyle: { color: 'white' } },
                //     { name: '河北', value: [114.5000, 38.1000, 10], itemStyle: { color: 'white' } },
                //     { name: '山西', value: [112.5500, 37.8500, 10], itemStyle: { color: 'white' } },
                    
                    

                //     // Other data points...
                // ],
                symbolSize: function (val) {
                    return val[2] / 4;
                },
                label: {
                    formatter: '{b}',
                    position: 'right',
                    show: false,
                },
                emphasis: {
                    label: {
                        show: false
                    },
                    scale: true,
                    animation: true,
                    animationDuration: 300,
                    animationEasing: 'cubicInOut',
                    rippleEffect: {
                        brushType: 'stroke',
                        period: 4,
                        scale: 4,
                        color: 'yellow' // 水波纹效果的颜色为黄色
                    },
                    itemStyle: {
                        color: 'rgba(25, 100, 150, 0.5)',
                        shadowBlur: 50,
                        shadowColor: 'rgba(25, 100, 150, 0.5)'
                    }
                },
                itemStyle: {
                    shadowBlur: 10,
                    shadowColor: 'rgba(25, 100, 150, 0.5)'
                },
                animation: true,
                animationDuration: 1000,
                animationEasing: 'quadraticOut'
            }
        ]
    };

    myChart.setOption(option);
    window.addEventListener("resize", function () {
        myChart.resize();
    });
})();