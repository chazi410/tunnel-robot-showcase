import React from 'react';
import './ProductInfo.css';

const ProductInfo = () => {
  const features = [
    { icon: '⚡', title: '一键测量与扫描', description: '一键操作，简单高效，提升作业效率。' },
    { icon: '🔌', title: '多仪器接入', description: '支持全站仪、南方等多种设备与接口接入，兼容性强。' },
    { icon: '🤖', title: '自主导航与回充', description: '具备自主导航与自动对接充电功能，降低运维成本。' },
    { icon: '⚖️', title: '自动调平', description: '设备自动找平，减少人为误差，快速投入作业。' },
    { icon: '☁️', title: '实时上传与分析', description: '数据实时回传云端，支持快速分析与结果共享。' },
    { icon: '🛡️', title: '安全可靠', description: '防护等级IP67，支持涉水作业，保障施工安全。' },
    { icon: '👤', title: '1人1机操作', description: '单人即可完成部署与操作，降低人力投入。' },
    { icon: '🎯', title: '毫米级精度', description: '先进算法与传感器融合，提供高精度量测结果。' },
    { icon: '🔍', title: '多传感器融合', description: '基于"相机+激光"组合，实现大场景小细节的实时监测。' },
    { icon: '⚠️', title: '实时监测预警', description: '通过剪力模块识别异常，结合多传感器技术进行预警。' },
    { icon: '💻', title: '高性能处理', description: '采用700ps重力芯片，实现智能数据的实时处理。' },
    { icon: '🔋', title: '低功耗长续航', description: '基于并行计算与高效解码技术，实现低功耗与长续航。' }
  ];

  const specifications = [
    { label: '工作环境温度', value: '-20℃~50℃' },
    { label: '工作环境湿度', value: '5%~95%' },
    { label: '重量', value: '≤12kg' },
    { label: '边端算力', value: '70TOPS' },
    { label: '展开高度', value: '1800mm' },
    { label: '可见光相机', value: '1200w像素' },
    { label: '激光雷达', value: '≥24万点/秒'},
    { label: '通信方式', value: '4G/5G'},
    { label: '防护等级', value: 'lp56' }
  ];

  return (
    <div className="product-info">
      <div className="hero-section">
        <h2>隧道开挖面安全监测机器人</h2>
        <p className="hero-description">
          隧道开挖面安全监测机器人实现了隧道开挖面围岩挤出变形（软岩段落）
          与局部掉块（硬岩段落）等围岩灾害，瓦斯、CO、CO<sub>2</sub>、H<sub>2</sub>S等气体灾害，
          突泥涌水等水质灾害风险的预警预报，可以有效降低隧道施工灾害突发
          导致的人员与财产损失，为隧道安全施工、优化施工环境、保障项目进度提供有力保障。
        </p>
      </div>

      <div className="features-section">
        <h3>核心特性</h3>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="specifications-section">
        <h3>技术规格</h3>
        <div className="specs-grid">
          {specifications.map((spec, index) => (
            <div key={index} className="spec-item">
              <span className="spec-label">{spec.label}</span>
              <span className="spec-value">{spec.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
