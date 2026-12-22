import { describe, expect, it } from 'vitest'
import { getErrorMessage } from '@/utils/helper'

describe('getErrorMessage', () => {
    it('返回 Error 实例的 message', () => {
        expect(getErrorMessage(new Error('下载失败'))).toBe('下载失败')
    })

    it('非 Error 异常转为字符串', () => {
        expect(getErrorMessage('超时')).toBe('超时')
        expect(getErrorMessage(404)).toBe('404')
        expect(getErrorMessage(undefined)).toBe('undefined')
    })
})
