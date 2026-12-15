# 글꼴 크기 재설정 명령

## 요약

표시 글꼴 크기를 재설정합니다.

## 설명

현재 글꼴 범주의 표시 글꼴 크기를 기본 크기로 재설정합니다. 기본 크기는 [**현재 글꼴 크기를 기본값으로** 명령](set_default_font_size)으로 설정할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **보기** \> **글꼴** \> **글꼴 크기 재설정**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+0
- 기본 바로 가기 키 (Mac): ⌘0

## 플러그인 명령 ID

```
EEID_RESET_FONT_SIZE (3876)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3876);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3876
```
