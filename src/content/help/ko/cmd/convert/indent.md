# 줄 들여쓰기 명령

## 요약

선택 영역의 줄 들여쓰기를 합니다.

## 설명

선택 영역에서 각 줄의 시작 부분에 탭 문자를 삽입합니다. 여러 줄이 선택되어 있으면 이 명령은 [**탭 또는 줄 들여쓰기** 명령](../edit/tab)과 같습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **줄 들여쓰기**
- [모든 명령](../tools/all_commands): **변환** \> **줄 들여쓰기**
- 도구 모음: ![줄 들여쓰기](../../images/indent.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음
- 기본 바로 가기 키 (Mac): ⌘]

## 플러그인 명령 ID

```
EEID_INDENT (4358)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Indent();
```

### \[VBScript\]

```vbscript
document.selection.Indent
```
