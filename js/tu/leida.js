(function() {
    var myChart = echarts.init(document.querySelector(".bar1 .chart"));
    option = {
        backgroundColor: '',
        grid: {
            top: "20%",
            left: "3%",
            right: "4%",
            bottom: "10%",
            show: true,
            borderColor: "#A80A0A",
            containLabel: true
          },
        color: ["rgba(245, 166, 35, 1)", "rgba(19, 173, 255, 1)"],
        title: {
            show: true,
            left: "40%",
            top: "1%",
            textStyle: {
                fontSize: 18,
                color: "#fff",
                fontStyle: "normal",
                fontWeight: "normal"
            }
        },
        tooltip: {
            show: true,
            trigger: "item"
        },
        legend: {
            show: true,
            icon: "circle",
            // 修改位置到图表下方并居中
            left: "center",
            top: "bottom",
            orient: "horizontal",
            textStyle: {
                fontSize: 14,
                color: "#fff"
            },
            data: ["省内", "省外"]
        },
        radar: {
            center: ["50%", "50%"],
            radius: "56%",
            startAngle: 90,
            splitNumber: 4,
            shape: "circle",
            splitArea: {
                areaStyle: {
                    color: ["transparent"]
                }
            },
            axisLabel: {
                show: false,
                fontSize: 18,
                color: "#fff",
                fontStyle: "normal",
                fontWeight: "normal"
            },
            axisLine: {
                show: true,
                lineStyle: {
                    color: "white"
                }
            },
            splitLine: {
                show: true,
                lineStyle: {
                    color: "white"
                }
            },
            indicator: [{
                name: "政治建设力",
                max: 88
            }, {
                name: "思想引领力",
                max: 88
            }, {
                name: "组织覆盖力",
                max: 88
            }, {
                name: "作风纪律力",
                max: 88
            }, {
                name: "制度执行力",
                max: 88
            }, {
                name: "业务能力",
                max: 88
            }, {
                name: "服务意识",
                max: 88
            }, {
                name: "创新贡献",
                max: 88
            }]
        },
        series: [{
            name: "省内",
            type: "radar",
            symbol: "circle",
            symbolSize: 10,
            areaStyle: {
                normal: {
                    color: "rgba(245, 166, 35, 0.4)"
                }
            },
            itemStyle: {
                color: 'rgba(245, 166, 35, 1)',
                borderColor: 'rgba(245, 166, 35, 0.3)',
                borderWidth: 10,
            },
            lineStyle: {
                normal: {
                    type: "dashed",
                    color: "rgba(245, 166, 35, 1)",
                    width: 2
                }
            },
            data: [
                [80, 50, 55, 80, 50, 80, 48, 43]
            ]
        }, {
            name: "省外",
            type: "radar",
            symbol: "circle",
            symbolSize: 10,
            itemStyle: {
                normal: {
                    color: 'rgba(19, 173, 255, 1)',
                    borderColor: "rgba(19, 173, 255, 0.4)",
                    borderWidth: 10
                }
            },
            areaStyle: {
                normal: {
                    color: "rgba(19, 173, 255, 0.5)"
                }
            },
            lineStyle: {
                normal: {
                    color: "rgba(19, 173, 255, 1)",
                    width: 2,
                    type: "dashed"
                }
            },
            data: [
                [60, 60, 65, 60, 70, 40, 80, 63]
            ]
        }]
    };
    myChart.setOption(option);
    window.addEventListener("resize", function () {
        myChart.resize();
    });
})();