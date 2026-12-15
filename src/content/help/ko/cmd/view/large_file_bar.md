# 대용량 파일 컨트롤러 명령
## 요약

대용량 파일 컨트롤러를 보이거나 또는 숨깁니다.

## 설명

대용량 파일 컨트롤러를 표시하거나 숨깁니다. 대용량 파일 컨트롤러는 (사용자 지정 대화 상자의 [파일 페이지](../../dlg/customize/file/index)에 있는)
**대용량 파일을 열때 대용량 파일 컨트롤러 나타내기** 체크 박스가 선택되어 있을 때 대용량 파일을 열면 표시됩니다.

**빠른 보기 모드** 체크 박스가 선택되어 있으면 **적용**, **<<**, **>>** 버튼은 지정한 범위를 [빠른 보기 모드](../../howto/file/file_fast_view)로 엽니다. 그렇지 않으면 일반 모드로 범위를 엽니다.

이 명령은 EmEditor Professional에서만 사용할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **보기** \> **대용량 파일 컨트롤러**
- [모든 명령](../tools/all_commands): **보기** \> **대용량 파일 컨트롤러**
- 도구 모음: ![대용량 파일 컨트롤러](../../images/large_file_bar.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_LARGE_FILE_BAR (4449)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4449);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4449
```
