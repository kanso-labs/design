import assert from 'node:assert/strict'
import { test } from 'node:test'

import { namesInHtml, namesInSource } from './symbols.ts'

test('the icons a page draws, in the preview frames too', () => {
  const html =
    '<span aria-hidden="true" class="icon">search</span>' +
    '<span class="kui-icon-button">not_an_icon</span>' +
    '<iframe srcdoc="&lt;span class=&quot;k-icon k-icon--fill&quot;&gt;home&lt;/span&gt;"></iframe>'
  assert.deepEqual([...namesInHtml(html)].sort(), ['home', 'search'])
})

test('the icons the source names, for those drawn only in the browser', () => {
  const source = `
    <Icon name="add" />
    <Icon name={kansoUi ? 'check_circle' : 'design_services'} />
    const sections = [{ icon: 'flag', path: 'get-started' }]
    <Icon name={section.icon} />
  `
  assert.deepEqual([...namesInSource(source)].sort(), [
    'add',
    'check_circle',
    'design_services',
    'flag',
  ])
})
