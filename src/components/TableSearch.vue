<template>
    <el-form ref="formRef" :model="formData">
        <el-row :gutter="24">
            <template v-for="item in formItemAttrs" :key="item.prop">
                <el-col v-bind="item.col">
                    <el-form-item :label="item.label" :prop="item.prop">
                        <component v-model="formData[item.prop]" :is="isComp(item.comp)" :placeholder="item.placeholder">
                            <template v-if="item.comp === 'select'">
                                <el-option label="全部" :value="''"></el-option>
                                <el-option v-for="opt in item.options" 
                                :key="opt.value" 
                                :label="opt.label" 
                                :value="opt.value" />
                            </template>
                        </component>
                    </el-form-item>
                </el-col>
            </template>
        </el-row>
        <el-row>
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button @click="handleReset(formRef)">重置</el-button>
        </el-row>
    </el-form>
</template>
<script setup>
import { ref,reactive,computed } from 'vue'

const props = defineProps({
    formItem: {
        type: Array,
        default: () => []
    }
})

const emit = defineEmits(['search'])

const formItemAttrs = computed(() => {
    const { formItem } = props
    formItem.forEach(item => {
        item.col = { 
            xs: 24,  // <768px (手机横屏/超小屏) 占满整行 (24列)
            sm: 12,  // ≥768px (平板/小屏) 占一半 (12列)
            md: 8,   // ≥992px (中屏) 占三分之一 (8列)
            lg: 6,   // ≥1200px (大屏桌面) 占四分之一 (6列)
            xl: 6    // ≥1920px (超大屏) 维持四分之一 (6列)
        };
    })
    return formItem
})

// 定义表单数据
const formRef = ref(null)
const formData = reactive({})
const isComp = (comp) => {
    return {
        input: 'el-input',
        select: 'el-select',
    }[comp]
}

// 定义查询方法
const handleSearch = () => {
    // console.log(formData)
    emit('search',formData)
}

// 定义重置方法
const handleReset = (formEl) => {
    // 先重置表单数据，然后再触发查询
    if(!formEl) return
    formEl.resetFields()
    // 触发查询事件，传递空参数
    emit('search',formData)
}
</script>

