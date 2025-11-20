(function() {
  // 基于准备好的dom，初始化echarts实例
  var myChart = echarts.init(document.querySelector(".bar1 .chart"));
  const provinceData = [
    { name: '河北', value: 27, geoCoord: [114.530235, 38.037433] },  
    { name: '山西', value: 2, geoCoord: [112.562678, 37.873499] },  
    { name: '辽宁', value: 7, geoCoord: [123.431474, 41.836175] },  
    { name: '吉林', value: 6, geoCoord: [125.32568, 43.897016] },  
    { name: '黑龙江', value: 2, geoCoord: [126.661665, 45.74208] },  
    { name: '江苏', value: 88, geoCoord: [118.767413, 32.041544] },  
    { name: '浙江', value: 164, geoCoord: [120.153576, 30.287459] },  
    { name: '安徽', value: 16, geoCoord: [117.283042, 31.86119] },  
    { name: '福建', value: 47, geoCoord: [119.306239, 26.075302] },  
    { name: '江西', value: 10, geoCoord: [115.892151, 28.676493] },  
    { name: '山东', value: 33, geoCoord: [117.000923, 36.675807] }, 
    { name: '河南', value: 17, geoCoord: [113.665412, 34.757975] },  
    { name: '湖北', value: 10, geoCoord: [114.298572, 30.584355] },  
    { name: '湖南', value: 23, geoCoord: [112.982279, 28.19409] },
    { name: '广东', value: 254, geoCoord: [113.280637, 23.125178] }, 
    { name: '海南', value: 1, geoCoord: [110.33119, 20.031971] },
    { name: '四川', value: 30, geoCoord: [104.075809, 30.651239] }, 
    { name: '贵州', value: 6, geoCoord: [106.70546, 26.600055] },
    { name: '云南', value: 5, geoCoord: [102.710002, 25.045806] },  
    { name: '陕西', value: 11, geoCoord: [108.954347, 34.265502] },
    { name: '甘肃', value: 2, geoCoord: [103.826447, 36.05956] },
    { name: '青海', value: 1, geoCoord: [101.780268, 36.620939] },
    { name: '台湾', value: 67, geoCoord: [120.960515, 23.69781] },
    { name: '上海', value: 126, geoCoord: [121.473662, 31.230372] },
    { name: '北京', value: 154, geoCoord: [116.407394, 39.904211] },
    { name: '宁夏', value: 2, geoCoord: [106.155481, 37.321323] },
    { name: '内蒙古', value: 11, geoCoord: [111.76629, 40.81739] },
    { name: '西藏', value: 3, geoCoord: [91.117525, 29.647535] },
    { name: '新疆', value: 5, geoCoord: [87.627704, 43.793026] },
    { name: '广西', value: 3, geoCoord: [108.327546, 22.815478] },
    { name: '重庆', value: 6, geoCoord: [106.551643, 29.562849] },
    { name: '天津', value: 14, geoCoord: [117.200983, 39.084158] },
    { name: '南海诸岛', value: '-', geoCoord: [116.749998, 11.471888] },
    { name: '香港', value: 75, geoCoord: [114.173355, 22.320048] },
    { name: '澳门', value: '-', geoCoord: [113.54909, 22.198951] },
];

// 散点数据
const scatterData = provinceData.filter(item => item.value !== '-').map(item => ({
    name: item.name,
    value: item.geoCoord.concat(item.value)
}));

option = {
    visualMap: {
        show: true,
        calculable: true,
        min: 0,
        max: 300, // Adjust max to the maximum value in your provinceData
        inRange: {
            color: ['#2e6ded', '#2c9d81', '#ffca28', '#e83333'] // Colors for the visualMap range
        },
        textStyle: {
            color: 'white',
            fontWeight: 800,
            fontSize: 15
        }
    },
    geo: {
        map: 'china',
        roam: false,
        label: {
            show: true,
            color: '#ffffff',
            fontSize: 10,
            emphasis: {
                show: true
            }
        },
        itemStyle: {
            normal: {
                areaColor: '#323c48', // Default color for provinces not in visualMap range
                borderColor: '#404a59'
            },
            emphasis: {
                areaColor: '#2a333d' // Color when provinces are selected or hovered
            }
        }
    },
    series: [
        {
            type: 'scatter',
            coordinateSystem: 'geo',
            data: scatterData,
            symbolSize: function (val) {
                return Math.sqrt(val[2]) * 1; // Adjust symbolSize as needed
            },
            itemStyle: {
                color: '#ddb926'
            },
            emphasis: {
                label: {
                    show: true,
                    formatter: function (param) {
                        return param.data.name + ': ' + param.data.value[2];
                    },
                    textStyle: {
                        color: '#fff',
                        fontSize: 12,
                        fontWeight: 'bold'
                    }
                }
            }
        }
    ]  
};

myChart.setOption(option);
window.addEventListener("resize", function () {
    myChart.resize();
});
})();