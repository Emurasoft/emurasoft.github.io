# 저장 명령

## 요약

현재 파일을 저장합니다.

## 설명

이 명령은 문서의 제목이 정해지지 않은 경우라면 현재 파일 이름으로 문서를 저장합니다.
인코딩과 반환 방법을 변경하려면 [**다른 이름으로 저장** 명령](file_save_as) 또는
[**인코딩하여 저장 (여러 항목)** 명령](file_save_defined) 을 선택하시면 됩니다.

파일의 제목이 정해지지 않았으면 파일 이름을 입력하도록 하는 **다른 이름으로 저장** 대화 상자가 나타납니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **저장**
- [모든 명령](../tools/all_commands): **파일** \> **저장**
\> **저장**
- 도구 모음: ![저장 버튼](../../images/filesave.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+S

## 플러그인 명령 ID

```
EEID_FILE_SAVE (4099)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4099);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4099
```
