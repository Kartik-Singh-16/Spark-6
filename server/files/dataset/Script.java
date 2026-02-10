package com.o9.test.DP.CollabDP.Features_07.DemandAssumptions.EnterVolumeFromSalesAndMktgView;

import com.o9.PMMTest;
import com.o9.utilities.DataProperties;

public class Script extends PMMTest {
	
	static DataProperties data;
	public static String DAGroup;

	public static void enterVolume() {
		
		data = o9.properties.getData(Script.class.getPackage().toString());


		o9.launchApplication();
		o9.ui.login("DP_C2");
		o9.ui.pmm.demandPlanner.openWorkSpace();
		o9.ui.pmm.demandPlanner.consensus.expandPageGroup();
		o9.ui.pmm.demandPlanner.consensus.demandAssumptions.open();
		o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.openView();


		o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.versionFilter().selectValuesInFilter(data.get("version").split(";"),null,null);
		o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.planningItemGlobalFiler().selectValuesInFilter(data.get("nameofItemWiser").split(";"),data.get("levelAttributeForWiser"),null);
		o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.timeGlobalFilter().selectValuesInFilter(data.get("currentYear").split(";"),null,null);
		o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.planningAccountGlobalFiler().selectAllInFilter(null,data.get("levelAttributesForPlanningAccount").split(";"));
		o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.planningChannelGlobalFiler().selectAllInFilter(null,data.get("levelAttributesForPlanningChannel").split(";"));
		o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.planningRegionGlobalFiler().selectAllInFilter(null,data.get("levelAttributesForPlanningRegion").split(";"));
		o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.planningPnlGlobalFiler().selectAllInFilter(null,data.get("levelAttributesForPlanningPnl").split(";"));
		o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.planningLocationGlobalFiler().selectAllInFilter(null,null);
		o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.planningDemandDomainGlobalFiler().selectAllInFilter(null,data.get("levelAttributesForPlanningDemandDomain").split(";"));


		o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.overview().clickOnLinkIconInActions(Integer.parseInt(data.get("rowIndex")));

		o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.input().setPivotLayout(data.get("rowsToBeSelected").split(";"),data.get("columnToBeSelected").split(";"));
		int columnIndexForFirstMonth = o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.input().getColumnIndex(data.get("firstMonth"));
		o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.input().enterValueInCell(data.get("valueToBeEntered"),Integer.parseInt(data.get("rowIndex")),columnIndexForFirstMonth);
		String valueInColumnOfFirstMonth=o9.ui.pmm.demandPlanner.consensus.demandAssumptions.daSalesMktng.input().getValue(Integer.parseInt(data.get("rowIndex")),columnIndexForFirstMonth);
		valueInColumnOfFirstMonth=valueInColumnOfFirstMonth.replace(",","");
		if (o9.validator.validateText(data.get("valueToBeEntered"),valueInColumnOfFirstMonth)){
			o9.log.passWithScreenshot("Value is Matching with the entered Value");
		}else{
			o9.log.failWithScreenShot("Value is not Matching with the entered Value");
		}
	}

	public static void main(String[] args) {
		try {
			init("enterVolume", args);
			enterVolume();
		
		} catch (Exception e) {
			o9.log.failWithScreenShot("failed with exception " + e);
		} finally {
			closeTest();
		}
	}

}
