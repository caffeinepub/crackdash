import MixinStorage "blob-storage/Mixin";
import Principal "mo:core/Principal";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type Severity = { #green; #blue; #red };

  type PotholeReport = {
    id : Nat;
    location : Text;
    severity : Severity;
    photo : ?Storage.ExternalBlob;
    timestamp : Int;
    reporter : Principal;
  };

  module PotholeReport {
    public func compareByTimestamp(report1 : PotholeReport, report2 : PotholeReport) : Order.Order {
      if (report1.timestamp < report2.timestamp) {
        #less;
      } else if (report1.timestamp > report2.timestamp) {
        #greater;
      } else {
        #equal;
      };
    };
  };

  // Store single bids mapped to a nat ID
  let potholeReports = Map.empty<Nat, PotholeReport>();

  let socialCreditPoints = Map.empty<Principal, Nat>();
  var nextReportId = 0;

  public shared ({ caller }) func reportIssue(location : Text, severity : Severity, photo : ?Storage.ExternalBlob) : async () {
    switch (location == "") {
      case (true) {};
      case (false) { Runtime.trap("Location is required") };
    };

    let report : PotholeReport = {
      id = nextReportId;
      location;
      severity;
      photo;
      timestamp = 0; // Frontend sets the timestamp
      reporter = caller;
    };

    potholeReports.add(nextReportId, report);

    let currentPoints = switch (socialCreditPoints.get(caller)) {
      case (null) { 0 };
      case (?points) { points };
    };
    socialCreditPoints.add(caller, currentPoints + 1);

    nextReportId += 1;
  };

  public query ({ caller }) func getReports() : async [PotholeReport] {
    let reports = potholeReports.values().toArray();
    reports.sort(PotholeReport.compareByTimestamp);
  };

  public query func getLeaderBoard() : async [(Principal, Nat)] {
    socialCreditPoints.toArray();
  };
};
