# 오프라인 등록

[제품 등록 대화 상자](../../dlg/regist/index)를 사용한 등록에는 인터넷 연결이 필요합니다.

온라인 등록 중에 "Request error: sending request for url…No such host is known." 오류 메시지가 표시되고 시스템에서 인터넷에 액세스하는 데 특정 프록시 설정이 필요한 경우 [사용자 지정 프록시](../../dlg/customize/proxy/index)에서 설정할 수 있습니다.

인터넷에 연결하지 않고 EmEditor를 등록하려면 오프라인 등록 기능을 사용할 수 있습니다. 오프라인 등록에는 EmEditor 버전 24.4.2 이상이 필요합니다.

오프라인 등록에서는 등록 중에 라이선스 파일을 사용합니다. 라이선스 파일은 전자 메일로 고객에게 전달됩니다. 다음 단계에 따라 오프라인 라이선스로 EmEditor를 등록합니다.

1. [문의 양식](https://www.emeditor.com/support/#contact)으로 라이선스 파일을 요청합니다. 양식에는 [Emurasoft 고객 센터](https://support.emeditor.com/)에서 사용하는 전자 메일 주소를 사용하십시오. 등록 키 또는 [Stripe 구독 ID](https://support.emeditor.com/en/account/subscriptions)를 포함하십시오.
2. 요청에 대해 라이선스 파일이 첨부된 전자 메일로 답변드립니다. 관리자 권한 없이 액세스할 수 있는 로컬 디스크의 폴더에 라이선스 파일을 다운로드합니다.
3. 아직 EmEditor를 설치하지 않았으면 EmEditor를 설치합니다.
  - EmEditor를 사용자별로 설치하는 것을 권장하지만, 컴퓨터별로 설치해야 하는 경우 [설치 및 등록 가이드](https://help.emeditor.com/en/howto/registration/)를 참조하십시오.
4. 이미 EmEditor를 등록한 경우 [도움말 > 등록 정보](../../dlg/registration_info/index)를 사용하여 등록을 해제합니다.
5. EmEditor를 닫습니다. [명령 줄 옵션](../file/file_commandline#commandline-options) `/ol "licenseFilePath"`를 사용합니다. 여기서 `licenseFilePath`는 라이선스 파일의 절대 경로입니다. 다음은 명령의 예입니다.

```
EmEditor.exe /ol "C:\Users\Example\emeditorLicenseFile-a7PT7Au3TOelfK1w.txt"
```

- EmEditor를 컴퓨터별로 등록해야 하는 경우 `/ol` 대신 `/ola`를 사용할 수 있습니다(관리자 권한이 필요합니다).

6. EmEditor를 열고 [등록 정보](../../dlg/registration_info/index)를 표시하여 오프라인 등록이 성공했는지 확인합니다. 라이선스 파일은 EmEditor를 사용하는 데 더 이상 필요하지 않으므로 이제 삭제해도 됩니다.

- 구독을 갱신한 후 오프라인 라이선스로 다시 등록할 필요는 없습니다.

## 기술 정보

오프라인 등록의 내부 세부 사항은 [여기](https://www.emeditor.com/general/new-validation-system-explained/)에서 볼 수 있습니다.
