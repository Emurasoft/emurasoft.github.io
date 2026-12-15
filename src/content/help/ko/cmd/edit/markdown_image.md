# 이미지 명령

## 요약

이미지를 삽입합니다.

## 설명

[**위치 선택** 대화 상자](../../dlg/select_location/index)를 표시하고, 지정한 위치의 이미지를 삽입합니다.

HTML 문서에서는 이 명령이 Markdown 구문 대신 HTML 태그를 삽입합니다. 문서가 읽기 전용이면 이 명령을 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **Markdown/HTML** \> **이미지**
- [모든 명령](../tools/all_commands): **편집** \> **Markdown/HTML** \> **이미지**
- 도구 모음: ![이미지 버튼](../../images/image.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_MARKDOWN_IMAGE (23277)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23277);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23277
```
