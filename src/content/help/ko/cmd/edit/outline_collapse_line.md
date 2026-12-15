# 줄 축소 명령

## 요약

윤곽이 보여지는 동안 현재 줄을 축소합니다.

## 설명

윤곽이 표시되어 있을 때 이 명령은 현재 줄을 축소합니다. 텍스트 줄 왼쪽에 있는 "-" 버튼을 클릭하는 것과 같은 효과입니다. 윤곽 가이드가 표시되어 있어야 합니다([**윤곽 가이드** 명령](../view/outline_guide) 참조).

## 실행하는 방법

- 기본 메뉴: **편집** \> **윤곽** \> **줄 축소**
- [모든 명령](../tools/all_commands): **편집** \> **윤곽** \> **줄 축소**
- 도구 모음: ![줄 축소](../../images/outline_collapse_line.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_OUTLINE_COLLAPSE_LINE (4413)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4413);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4413
```
