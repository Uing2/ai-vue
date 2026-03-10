<template>
  <div class="consultations-container">
    <h2>咨询记录列表</h2>
    <el-timeline style="max-width: 600px; margin-top: 20px;">
      <el-timeline-item timestamp="2024/03/12" placement="top">
        <el-card>
          <h4>用户咨询 - 产品功能</h4>
          <p>王先生 提交于 2024/03/12 20:46</p>
        </el-card>
      </el-timeline-item>
      <el-timeline-item timestamp="2024/03/10" placement="top">
        <el-card>
          <h4>技术支持 - 登录问题</h4>
          <p>李女士 提交于 2024/03/10 10:23</p>
        </el-card>
      </el-timeline-item>
      <el-timeline-item timestamp="2024/03/08" placement="top">
        <el-card>
          <h4>商务合作 - 代理意向</h4>
          <p>张经理 提交于 2024/03/08 15:30</p>
        </el-card>
      </el-timeline-item>
    </el-timeline>
  </div>
</template>

<script setup>
</script>

<style scoped>
.consultations-container {
  padding: 20px;
}
</style>