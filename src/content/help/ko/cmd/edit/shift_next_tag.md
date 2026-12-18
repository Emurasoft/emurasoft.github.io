# 일치 태그 선택 명령

## 요약

선택 영역을 일치 태그까지 확장합니다.

## 설명

XML 또는 XHTML 문서에서 커서가 여는 태그 또는 닫는 태그에 있을 때 이 명령은 선택 영역을 대응하는 닫는 태그 또는 여는 태그까지 확장합니다.

## 실행하는 방법

- 기본 메뉴: **검색** \> **현재 태그 선택**
- [모든 명령](../tools/all_commands): **편집** \> **선택 확장** \> **일치 태그 선택**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+SHIFT+.
- 기본 바로 가기 키 (Mac): ⌃⇧.

## 플러그인 명령 ID

```
EEID_SHIFT_NEXT_TAG (4602)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4602);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4602
```
